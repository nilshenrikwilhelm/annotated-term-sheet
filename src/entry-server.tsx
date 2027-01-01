import { renderToString } from "react-dom/server";
import { CONNECTOR_LIVE } from "@/lib/connector";
import App from "./App";
import { clauseGuide } from "@/lib/for-ai";

/** The app plus the full guide as plain text inside the page, for readers that don't run JavaScript. */
export const render = () => renderToString(<App />);

export const llms = () => `# The annotated term sheet

> A seed term sheet explained clause by clause: what it means, the founder-standard version and the version to resist. Free, from thePlaybook. Modelled on the openly published byFounders seed term sheet. Not legal advice.

Tool: https://terms.theplaybook.tech

${clauseGuide}
${CONNECTOR_LIVE ? `
## Live access for AI assistants

thePlaybook also runs a remote MCP server covering funding routes, benchmarks, investors, grants and term sheets: https://mcp.theplaybook.tech/llms.txt (CHF 50, paid once, included with the course).
` : ""}`;
