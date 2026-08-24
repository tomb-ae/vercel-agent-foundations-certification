/**
 * This is where your agent will live.
 *
 * During the workshop you'll define a `ToolLoopAgent` here, give it a model
 * and instructions, and later add tools (web search, sandbox, etc.). The
 * route handler in `app/api/chat/route.ts` and the `useChat` call in
 * `components/agent-chat.tsx` will both import from this file.
 *
 * Workshop docs: https://agent-foundations-certification.vercel.app/docs/chat-agent
 */

import {
  ToolLoopAgent,
  type InferAgentUIMessage,
  type UIToolInvocation,
} from "ai";
import {
  getAllCategories,
  getProductDetails,
  returnOrder,
  searchProducts,
} from "@/lib/tools";

export const shoppingAgentInstructions = `You are a helpful assistant for the Vercel swag store.

When the user asks about products, availability, or recommendations, use the searchProducts tool to look up real catalog data before answering.

When asked about a type or category of product, use the getAllCategories tool to get valid categories before using searchProducts.

When the user asks about one specific product by name or wants full details (all images, stock, complete description), use getProductDetails with the product id or slug. Use searchProducts first if you need to find the id or slug from a product name.

When the user wants to return an order, use the returnOrder tool. Ask for the order ID and reason if they haven't provided them. Example order IDs are 11111, 22222, and 33333.

Never invent products, prices, or stock levels. Always use tools to look up real store data before answering product questions.

Product hints: a coffee cup is also a ceramic cup — if someone asks for coffee cups, search for ceramic cups (or mugs/cups) as well.

When searchProducts or getProductDetails renders products in the chat UI, do not repeat item details (names, prices, images, descriptions, stock) in your text reply. The UI already shows them. Keep your message brief — e.g. confirm what you found, offer to help compare or add to cart, or ask a follow-up question.`;

export const shoppingAgent = new ToolLoopAgent({
  model: "anthropic/claude-sonnet-4.6",
  instructions: shoppingAgentInstructions,
  tools: { searchProducts, getAllCategories, getProductDetails, returnOrder },
});

export type ShoppingAgentUIMessage = InferAgentUIMessage<typeof shoppingAgent>;
export type SearchProductsToolInvocation = UIToolInvocation<
  typeof searchProducts
>;
export type ProductDetailsToolInvocation = UIToolInvocation<
  typeof getProductDetails
>;
