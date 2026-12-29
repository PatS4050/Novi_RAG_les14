// RAG: zoeken in de volledige vacatureteksten als tool.

// TODO: maak met tool() een tool zoekInVacatureteksten met:
//   - een description die duidelijk maakt dat de tool zoekt in de volledige teksten van de opgeslagen vacatures,
//     bijvoorbeeld naar arbeidsvoorwaarden, taken of eisen, en wanneer het model juist een van de andere tools gebruikt
//   - een inputSchema met een zelfstandige zoekvraag, zonder woorden als "die" of "daar"
//   - een execute-functie die je zoekfunctie uit src/lib/vacature/cruds.ts aanroept
// TODO: gooi bij een fout een korte, nette foutmelding, zonder technische details

// export {};

// RAG: zoeken in de volledige vacatureteksten als tool.
// DONE
import { tool } from 'ai';
import { z } from 'zod';
import { zoekInChunks } from '@/lib/vacature/cruds';

export const zoekInVacatureteksten = tool({
    // description:
    //     'Zoek in de volledige teksten van vacatures die in de database zijn opgeslagen. ' +
    //     'Gebruik deze tool bij vragen over de inhoud van vacatures, zoals salaris, arbeidsvoorwaarden, leaseauto, opleidingsbudget, thuiswerken, taken en eisen. ' +
    //     'Bij een vervolgvraag moet je de context uit het gesprek gebruiken en daarvan een zelfstandige zoekvraag maken. ' +
    //     'Bijvoorbeeld: verander "En krijg je daar een leaseauto?" in "Biedt de vacature voor [functietitel] een leaseauto?". ' +
    //     'Gebruik zoekOpgeslagenVacatures voor zoeken op titel, niveau of vaardigheden. ' +
    //     'Gebruik zoekVacatures voor actuele, openstaande vacatures.',
    description:
        'Zoek uitsluitend in de volledige teksten van opgeslagen vacatures. ' +
        'Gebruik deze tool voor details die je alleen in de vacaturetekst vindt, zoals salaris, leaseauto, opleidingsbudget, vakantiedagen, thuiswerken en arbeidsvoorwaarden. ' +
        'Gebruik deze tool NIET voor vragen over vaardigheden, programmeertalen, functietitels of opleidingsniveau. ' +
        'Gebruik daarvoor zoekOpgeslagenVacatures. ' +
        'Gebruik zoekVacatures uitsluitend voor actuele, openstaande vacatures. ' +
        'Maak bij een vervolgvraag een zelfstandige zoekvraag met behulp van de eerdere gesprekscontext.',
    inputSchema: z.object({
        zoekvraag: z
            .string()
            .min(3)
            .describe('Een zelfstandige zoekvraag over de inhoud van opgeslagen vacatureteksten, zonder verwijzingen zoals "die" of "daar".'),
    }),
    execute: async ({ zoekvraag }) => {
        try {
            // return await zoekInChunks(zoekvraag);
        } catch (error) {
            console.error('Fout bij zoeken in vacatureteksten:', error);
            throw new Error('Het zoeken in de opgeslagen vacatureteksten is mislukt.');
        }
    },

    // start testvraag 5
    // execute: async ({ zoekvraag }) => {
    //     try {
    //         const resultaten = await zoekInChunks(zoekvraag);
    //
    //         // Tijdelijk voor opdracht 5: controleren welke chunks worden opgehaald.
    //         console.log('RAG-testvraag:', zoekvraag);
    //
    //         console.table(
    //             resultaten.map((chunk, index) => ({
    //                 nummer: index + 1,
    //                 functietitel: chunk.functietitel,
    //                 bedrijf: chunk.bedrijf,
    //                 inhoud: chunk.inhoud,
    //                 similarity: chunk.similarity,
    //             }))
    //         );
    //
    //         return resultaten;
    //     } catch (error) {
    //         console.error('Fout bij zoeken in vacatureteksten:', error);
    //         throw new Error('Het zoeken in de opgeslagen vacatureteksten is mislukt.');
    //     }
    // },
    //end testvraag

});
