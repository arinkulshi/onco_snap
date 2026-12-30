export type LlmConfiguredMode = "auto" | "live" | "offline";

export type LlmRuntimeStatus = {
  mode: "live" | "offline";
  configuredMode: LlmConfiguredMode;
  hasApiKey: boolean;
  model: string;
  reason: string;
};

export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash-lite";

function parseConfiguredMode(rawMode: string | undefined): LlmConfiguredMode {
  const normalized = rawMode?.trim().toLowerCase();
  if (normalized === "live" || normalized === "offline") {
    return normalized;
  }
  return "auto";
}

export function getLlmRuntimeStatus(
  env: Record<string, string | undefined> = process.env,
): LlmRuntimeStatus {
  const trimmedKey = env.GEMINI_API_KEY?.trim() ?? "";
  const hasApiKey = Boolean(trimmedKey);
  const configuredMode = parseConfiguredMode(env.LLM_MODE);
  const model = env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;

  if (configuredMode === "offline") {
    return {
      mode: "offline",
      configuredMode,
      hasApiKey,
      model,
      reason: "Offline mode forced via LLM_MODE=offline",
    };
  }

  if (hasApiKey) {
    return {
      mode: "live",
      configuredMode,
      hasApiKey,
      model,
      reason: "Gemini API key configured",
    };
  }

  if (configuredMode === "live") {
    return {
      mode: "offline",
      configuredMode,
      hasApiKey,
      model,
      reason:
        "LLM_MODE=live requested, but GEMINI_API_KEY is missing — falling back to Offline Demo",
    };
  }

  return {
    mode: "offline",
    configuredMode,
    hasApiKey,
    model,
    reason: "No GEMINI_API_KEY detected — running in Offline Demo mode",
  };
}
