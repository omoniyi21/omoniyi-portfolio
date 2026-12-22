import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";

// Build-time only: renders one route to HTML so its text is in the page
// before JavaScript runs. Used by scripts/build-metadata.mjs.
export async function renderRoute(route) {
  const { prelude } = await prerender(
    <StaticRouter location={route}>
      <App />
    </StaticRouter>,
    {
      // Keep every section inline instead of streaming large ones in by script.
      progressiveChunkSize: Infinity,
      onError(error) { throw error; },
    },
  );
  return new Response(prelude).text();
}
