"use client";

import { useEffect } from "react";
import { CHAT_WIDGET_SRC } from "@/config/chatAgents";

/**
 * <ChatWidget agentId="..." />
 *
 * Injects the embed script
 *   <script src={CHAT_WIDGET_SRC} data-agent-id={agentId} async></script>
 * into document.body on mount, and on unmount removes the script plus every
 * DOM node the widget created, so client-side navigation never leaves two
 * widgets (or the wrong agent) on screen.
 *
 * How the widget marks its DOM: every node it adds to <body> has an id that
 * starts with `wai-<agentId>` (launcher "-btn", panel "-box", "-teasers",
 * "-trigger-badge", ...), and its <style> tags in <head> reference those ids.
 * It also skips mounting if its launcher already exists, so leftovers must be
 * gone before the same agent mounts again.
 *
 * The script fetches its config asynchronously, so it can still mount DOM
 * *after* we unmounted (e.g. a fast navigation). A small MutationObserver
 * removes anything a retired agent adds late.
 */

const SCRIPT_MARKER = "data-nexa-chat-widget";
const SHARED_STYLE_IDS = ["wai-auth-card-styles"];

const domPrefix = (agentId: string) => "wai-" + agentId.replace(/[^a-zA-Z0-9]/g, "-");

const activePrefixes = new Set<string>();
const retiredPrefixes = new Set<string>();
let sweeper: MutationObserver | null = null;

function belongsTo(node: Node, prefix: string): boolean {
  if (!(node instanceof Element)) return false;
  if (node.id && node.id.startsWith(prefix)) return true;
  return node.tagName === "STYLE" && (node.textContent ?? "").includes(`#${prefix}-`);
}

function removeWidgetDom(prefix: string) {
  document.querySelectorAll(`[id^="${prefix}"]`).forEach((el) => el.remove());
  document.head.querySelectorAll("style").forEach((el) => {
    if (belongsTo(el, prefix)) el.remove();
  });
}

function removeSharedDomIfIdle() {
  if (activePrefixes.size > 0) return;
  SHARED_STYLE_IDS.forEach((id) => document.getElementById(id)?.remove());
}

function ensureSweeper() {
  if (sweeper || typeof MutationObserver === "undefined") return;
  sweeper = new MutationObserver((mutations) => {
    if (retiredPrefixes.size === 0) return;
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        for (const prefix of retiredPrefixes) {
          if (belongsTo(node, prefix)) {
            (node as Element).remove();
            break;
          }
        }
      });
    }
  });
  sweeper.observe(document.body, { childList: true });
  sweeper.observe(document.head, { childList: true });
}

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export default function ChatWidget({ agentId }: { agentId: string }) {
  useEffect(() => {
    if (!agentId) return;
    const prefix = domPrefix(agentId);
    const w = window as IdleWindow;

    retiredPrefixes.delete(prefix);
    activePrefixes.add(prefix);
    ensureSweeper();
    removeWidgetDom(prefix); // clear leftovers so the widget's "already mounted" guard doesn't skip us

    let script: HTMLScriptElement | null = null;
    const inject = () => {
      script = document.createElement("script");
      script.src = CHAT_WIDGET_SRC;
      script.async = true;
      script.setAttribute("data-agent-id", agentId);
      script.setAttribute(SCRIPT_MARKER, "");
      document.body.appendChild(script);
    };

    // Load after the page is interactive so the widget never competes with first paint.
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(inject, { timeout: 2500 });
    else timeoutId = setTimeout(inject, 300);

    return () => {
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      (script as HTMLScriptElement | null)?.remove();
      activePrefixes.delete(prefix);
      retiredPrefixes.add(prefix);
      removeWidgetDom(prefix);
      removeSharedDomIfIdle();
    };
  }, [agentId]);

  return null;
}
