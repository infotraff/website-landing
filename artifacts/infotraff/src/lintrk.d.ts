// LinkedIn Insight Tag global, installed by the snippet in index.html.
// Optional because ad blockers can stop the snippet from defining it.
export {};

declare global {
  interface Window {
    lintrk?: (action: "track", data: { conversion_id: number }) => void;
  }
}
