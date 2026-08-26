// Pi and OMP expose mutually exclusive package names. Runtime selection keeps
// this extension loadable by either host without bundling either dependency.
const isOmp = await import("@oh-my-pi/pi-coding-agent")
  .then(() => true)
  .catch(() => false);

const [agent, tui] = await Promise.all(
  isOmp
    ? [import("@oh-my-pi/pi-coding-agent"), import("@oh-my-pi/pi-tui")]
    : [import("@mariozechner/pi-coding-agent"), import("@mariozechner/pi-tui")],
);

export const runtime = isOmp ? "omp" : "pi";

export interface TUI {
  requestRender(full?: boolean): void;
}

export type EditorOptions = Record<string, never>;
export type EditorTheme = Record<string, never>;
export type AutocompleteProvider = unknown;

class EditorBase {
  public tui: TUI | undefined;
  public borderColor: ((text: string) => string) | undefined;

  constructor(..._args: unknown[]) {}

  setAutocompleteProvider(_provider: AutocompleteProvider): void {}
  handleInput(_data: string): void {}
  getText(): string { return ""; }
  getCursor(): { line: number; col: number } { return { line: 0, col: 0 }; }
  setText(_text: string): void {}
  getPaddingX(): number { return 0; }
  invalidate(): void {}
  render(_width: number): string[] { return []; }
}

export const CustomEditor = agent.CustomEditor as unknown as typeof EditorBase;
export const matchesKey = tui.matchesKey as unknown as (input: string, key: string) => boolean;
export const truncateToWidth = tui.truncateToWidth as unknown as (text: string, width: number, suffix?: string) => string;
export const visibleWidth = tui.visibleWidth as unknown as (text: string) => number;
