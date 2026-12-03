/**
 * Chat agent configuration — the ONLY place agent IDs live.
 *
 * Each page route maps to the agent whose widget it should load.
 * Routes that are not listed load no widget at all.
 *
 * To change which agent a page uses, edit one line in `chatAgentByRoute`.
 * To give another page a widget, add one line, e.g.  "/careers": AGENTS.agent1,
 * To add a brand-new agent from an embed snippet, copy the value of its
 * `data-agent-id` attribute into `AGENTS` (see README → "Chat widget").
 */

/** The embed script every agent shares. Only `data-agent-id` differs. */
export const CHAT_WIDGET_SRC = "https://wisdom.ai-signity.com/embed/widget.js";

export const AGENTS = {
  agent1: "cmx490trh005fmz0iqu0tz0es", // Netzilla Assistant (replaced Aira)
  agent2: "cmwlpe8bn1dfapg0ib1eiiapr",
  agent3: "cmvxid5ys01mcpd0irjr8dzs6",
} as const;

export const chatAgentByRoute: Record<string, string> = {
  "/": AGENTS.agent1, // Home
  "/ai-solutions": AGENTS.agent2, // AI & Generative AI Solutions
  "/contact": AGENTS.agent3, // Contact Us
};

/** Exact-route lookup ("/contact/" and "/contact" are treated the same). */
export function getChatAgentId(pathname: string | null | undefined): string | undefined {
  if (!pathname) return undefined;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return chatAgentByRoute[normalized];
}
