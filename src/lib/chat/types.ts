// Les 12: berichttype met getypeerde tool-parts, zodat TypeScript weet wat er in part.input en part.output staat
import type { InferUITools, UIMessage } from 'ai';
import type { tools } from '@/lib/tools';

// TODO (RAG): maak een type voor de metadata van een bericht, bijvoorbeeld { bronnen?: string[] },
//             en gebruik dat hieronder in plaats van unknown

export type ChatMetadata = {
    bronnen?: {
        functietitel: string;
        bedrijf: string;
    }[];
};
//
// export type ChatMessage = UIMessage<
//     ChatMetadata,
//     never,
//     InferUITools<typeof tools>
// >;
//
// export type ChatMessagePart = ChatMessage['parts'][number];

export type ChatMessage = UIMessage<ChatMetadata, never, InferUITools<typeof tools>>;
export type ChatMessagePart = ChatMessage['parts'][number];
