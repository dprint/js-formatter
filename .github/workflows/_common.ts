import { step } from "gagen";

export const checkout = step({
  uses: "actions/checkout@v6",
});

export const setupDeno = step({
  uses: "denoland/setup-deno@v2",
});

export function setupNode(options?: { registryUrl?: string }) {
  const withConfig: Record<string, string> = {
    "node-version": "24.x",
  };
  if (options?.registryUrl != null) {
    withConfig["registry-url"] = options.registryUrl;
  }
  return step({
    uses: "actions/setup-node@v6",
    with: withConfig,
  });
}
