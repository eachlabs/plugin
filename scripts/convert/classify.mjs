import { HOST_API, HOST_WORKFLOWS, WORKFLOWS_PATH } from "./endpoints.mjs";

// "model", "workflows" or "no-known-host". The workflows skill is the one named
// eachlabs-workflows, or one whose calls go to the workflow routes.
export function classify(text, name) {
  const api = text.includes(HOST_API);
  const legacyWorkflows = text.includes(HOST_WORKFLOWS);
  if (!api && !legacyWorkflows) return "no-known-host";
  if (name === "eachlabs-workflows" || WORKFLOWS_PATH.test(text)) return "workflows";
  return legacyWorkflows && !api ? "workflows" : "model";
}
