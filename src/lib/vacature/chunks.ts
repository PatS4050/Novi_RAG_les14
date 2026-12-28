// RAG: hier komt alles rond chunks op één plek.alles blijft grijs, waarom is dat?
import { embedMany } from 'ai';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { EMBEDDING_MODEL } from '@/lib/vacature/embedding';
import type { Vacature } from '@/lib/vacature/schema';

// RAG (kant-en-klaar): knipt een tekst in stukken van ongeveer `grootte` tekens, die `overlap` tekens overlappen.
// Geplakte teksten hebben vaak geen witregels meer, daarom knippen we op lengte en schuiven we op naar de laatste punt,
// zodat een zin niet halverwege stopt. De grootte en overlap kies je zelf in de oefening.
// De standaardwaarden passen bij de voorbeeldvacatures (1100 tot 1900 tekens). Pas ze aan na de oefening.
export function maakChunks(tekst: string, grootte = 500, overlap = 50) {
    const chunks: string[] = [];
    let start = 0;

    while (start < tekst.length) {
        let eind = Math.min(start + grootte, tekst.length);

        // Knip bij voorkeur na een punt, zodat een zin niet halverwege stopt
        const punt = tekst.lastIndexOf('. ', eind);
        if (eind < tekst.length && punt > start + grootte / 2) {
            eind = punt + 1;
        }

        const chunk = tekst.slice(start, eind).trim();
        if (chunk) chunks.push(chunk);
        if (eind >= tekst.length) break;
        start = eind - overlap;
    }

    return chunks;
}

// TODO: maak een functie die bepaalt welke tekst je per chunk embedt.
//       Zet boven de chunk een korte aanduiding van de vacature, zoals de functietitel en het bedrijf.
// DONE Bepaalt welke tekst we per chunk embedden.

function embeddingTekstPerChunk(
    vacature: Pick<Vacature, 'functietitel' | 'bedrijf'>,
    chunk: string
) {
    return `Vacature: ${vacature.functietitel}
Bedrijf: ${vacature.bedrijf ?? 'Onbekend'}

${chunk}`;
}
// TODO: maak een functie indexeerVacature(vacatureId, vacature, tekst) die:
//       - de tekst in chunks knipt met maakChunks()
//       - met embedMany() in één keer de embeddings van alle chunks maakt
//       - de chunks opslaat in je nieuwe tabel. In de gegenereerde types is een vector-kolom een string: gebruik JSON.stringify()
// DONE Indexeert een vacature door deze op te delen in chunks,
// DONE embeddings te maken en alles op te slaan in Supabase.
export async function indexeerVacature(
    vacatureId: string,
    vacature: Pick<Vacature, 'functietitel' | 'bedrijf'>,
    tekst: string
) {
    const supabase = createSupabaseServerClient();

    // 1. Verdeel de vacaturetekst in chunks
    const chunks = maakChunks(tekst);

    // 2. Zet boven iedere chunk de functietitel en het bedrijf
    const tekstenVoorEmbedding = chunks.map((chunk) =>
        embeddingTekstPerChunk(vacature, chunk)
    );

    // 3. Maak alle embeddings in één keer
    const { embeddings } = await embedMany({
        model: EMBEDDING_MODEL,
        values: tekstenVoorEmbedding,
    });

    // 4. Verwijder eventueel bestaande chunks van deze vacature
    const { error: deleteError } = await supabase
        .from('vacature_chunks')
        .delete()
        .eq('vacature_id', vacatureId);

    if (deleteError) throw deleteError;

    // 5. Sla de nieuwe chunks en embeddings op
    if (chunks.length === 0) return;

    const nieuweChunks = chunks.map((chunk, index) => ({
        vacature_id: vacatureId,
        positie: index,
        inhoud: chunk,
        embedding: JSON.stringify(embeddings[index]),
    }));

    const { error: insertError } = await supabase
        .from('vacature_chunks')
        .insert(nieuweChunks);

    if (insertError) throw insertError;
}
