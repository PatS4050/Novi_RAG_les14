// RAG: tijdelijke Route Handler die chunks berekent voor vacatures die al waren opgeslagen. Open /api/chunks-vullen in de browser.
import { connection } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { indexeerVacature, maakChunks } from '@/lib/vacature/chunks';
import { embeddingTekst, maakEmbedding } from '@/lib/vacature/embedding';

export async function GET(request: Request) {
    // Altijd bij een request uitvoeren, nooit vooraf tijdens de build
    await connection();

    // Alleen lokaal te gebruiken, niet in productie
    if (process.env.NODE_ENV !== 'development') {
        return new Response('Niet beschikbaar', { status: 404 });
    }

    // TODO: haal alle vacatures op die nog geen chunks hebben
    // TODO: indexeer elke vacature met je functie indexeerVacature() uit src/lib/vacature/chunks.ts
    // TODO: geef terug hoeveel vacatures en chunks er zijn bijgewerkt
    // Tip: verander je later de chunkgrootte, dan moeten alle vacatures opnieuw. Maak daarvoor een optie, bijvoorbeeld /api/chunks-vullen?opnieuw=1
    // Maak verbinding met Supabase
    const supabase = createSupabaseServerClient();

    // Controleer of alle vacatures opnieuw geïndexeerd moeten worden
    const url = new URL(request.url);
    const opnieuw = url.searchParams.get('opnieuw') === '1';

    // Haal alle bestaande vacatures op
    const { data: vacatures, error } = await supabase
        .from('vacatures')
        .select('id, functietitel, bedrijf, tekst, niveau, vaardigheden, embedding');
    if (error) {
        throw error;
    }
// Maak ontbrekende embeddings voor de volledige vacatures.
    let embeddingsBijgewerkt = 0;

    for (const vacature of vacatures) {
        if (vacature.embedding) continue;

        const embedding = await maakEmbedding(
            embeddingTekst({
                functietitel: vacature.functietitel,
                niveau: vacature.niveau,
                vaardigheden: vacature.vaardigheden,
            })
        );

        const { error: updateError } = await supabase
            .from('vacatures')
            .update({
                embedding: JSON.stringify(embedding),
            })
            .eq('id', vacature.id);
        if (updateError) throw updateError;

        embeddingsBijgewerkt++;
    }
    // Haal bestaande chunks op, tenzij opnieuw indexeren is gevraagd
    let bestaandeIds = new Set<string>();

    if (!opnieuw) {
        const { data: chunks, error: chunkError } = await supabase
            .from('vacature_chunks')
            .select('vacature_id');

        if (chunkError) {
            throw chunkError;
        }

        bestaandeIds = new Set(
            chunks.map((chunk) => chunk.vacature_id)
        );
    }

    // Selecteer vacatures die nog geen chunks hebben
    const teIndexeren = opnieuw
        ? vacatures
        : vacatures.filter(
            (vacature) => !bestaandeIds.has(vacature.id)
        );

    let chunksBijgewerkt = 0;

    // Indexeer iedere vacature
    for (const vacature of teIndexeren) {
        await indexeerVacature(
            vacature.id,
            {
                functietitel: vacature.functietitel,
                bedrijf: vacature.bedrijf,
            },
            vacature.tekst
        );

        chunksBijgewerkt += maakChunks(vacature.tekst).length;
    }

    // Geef het resultaat terug
    return Response.json({
        vacaturesBijgewerkt: teIndexeren.length,
        chunksBijgewerkt,
        embeddingsBijgewerkt,
        opnieuw,
    });
    // return Response.json({ bijgewerkt: 0 });
}
