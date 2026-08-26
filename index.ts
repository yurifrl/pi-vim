/**
 * pi-vim: Vim motions extension for pi-coding-agent.
 * Replaces the default input editor with a vim-modal editor.
 *
 * Integrates with @burneikis/pi-fzfp if it is also installed:
 * - Responds to "pi-fzfp:check-editor" so fzfp skips its own setEditorComponent.
 * - Receives wrapWithFuzzyFiles via "pi-fzfp:provider" and passes it to VimEditor.
 *
 * Both listeners are registered during the factory (before session_start), so
 * they are in place regardless of which extension's session_start fires first.
 */

import type { AutocompleteProvider } from "./runtime.js";
import { VimEditor } from "./vim-editor.js";

interface ExtensionAPI {
  events: { on(event: string, listener: (data: unknown) => void): void };
  on(event: string, listener: (event: unknown, ctx: { ui: { setEditorComponent(factory: (tui: unknown, theme: unknown, keybindings: unknown) => VimEditor): void } }) => void): void;
}

export default function (pi: ExtensionAPI) {
  let wrapAutocomplete: ((provider: AutocompleteProvider) => AutocompleteProvider) | undefined;

  // Ack fzfp's editor check — registered at factory time so it's always ready.
  pi.events.on("pi-fzfp:check-editor", (data) => {
    if (typeof data === "function") data();
  });

  pi.events.on("pi-fzfp:provider", (data) => {
    if (typeof data === "function") {
      wrapAutocomplete = data as (provider: AutocompleteProvider) => AutocompleteProvider;
    }
  });

  pi.on("session_start", (_event, ctx) => {
    ctx.ui.setEditorComponent((tui, theme, keybindings) =>
      new VimEditor(tui as never, theme as never, keybindings, undefined, wrapAutocomplete),
    );
  });
}
