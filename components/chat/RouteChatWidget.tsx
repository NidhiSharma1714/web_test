"use client";

import { usePathname } from "next/navigation";
import ChatWidget from "./ChatWidget";
import { getChatAgentId } from "@/config/chatAgents";

/**
 * Renders the chat widget for the current route, looked up in
 * config/chatAgents.ts. Mounted once in the root layout, so every page gets
 * its widget (or none) without touching page components.
 *
 * `key={agentId}` forces a full unmount/remount when the agent changes, so the
 * old agent's DOM is torn down before the new one loads. Navigating between
 * two routes that share an agent keeps the open conversation intact.
 */
export default function RouteChatWidget() {
  const agentId = getChatAgentId(usePathname());
  if (!agentId) return null;
  return <ChatWidget key={agentId} agentId={agentId} />;
}
