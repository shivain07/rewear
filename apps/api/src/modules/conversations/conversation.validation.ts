import { z } from "zod";

export {
    getMessagesQuerySchema,
    sendMessageSchema,
} from "@rewear/shared/conversations";

export const conversationIdSchema = z.object({
    id: z.string().uuid(),
});
