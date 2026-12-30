import { describe, expect, it } from "vitest";
import { DEFAULT_GEMINI_MODEL, getLlmRuntimeStatus } from "@/lib/llm-config";

describe("getLlmRuntimeStatus", () => {
  it("defaults to offline auto mode with default Gemini model when env is empty", () => {
    const status = getLlmRuntimeStatus({});
    expect(status).toEqual({
      mode: "offline",
      configuredMode: "auto",
      hasApiKey: false,
      model: DEFAULT_GEMINI_MODEL,
      reason: "No GEMINI_API_KEY detected — running in Offline Demo mode",
    });
  });

  it("enables live mode when GEMINI_API_KEY is configured", () => {
    const status = getLlmRuntimeStatus({
      GEMINI_API_KEY: "test-secret-key-123",
    });
    expect(status.mode).toBe("live");
    expect(status.configuredMode).toBe("auto");
    expect(status.hasApiKey).toBe(true);
    expect(status.model).toBe(DEFAULT_GEMINI_MODEL);
  });

  it("treats whitespace-only GEMINI_API_KEY as missing", () => {
    const status = getLlmRuntimeStatus({
      GEMINI_API_KEY: "   \t\n  ",
    });
    expect(status.mode).toBe("offline");
    expect(status.hasApiKey).toBe(false);
  });

  it("forces offline mode when LLM_MODE=offline even if a key exists", () => {
    const status = getLlmRuntimeStatus({
      GEMINI_API_KEY: "test-secret-key-123",
      LLM_MODE: "OFFLINE",
    });
    expect(status.mode).toBe("offline");
    expect(status.configuredMode).toBe("offline");
    expect(status.hasApiKey).toBe(true);
    expect(status.reason).toContain("LLM_MODE=offline");
  });

  it("safely falls back to offline mode when LLM_MODE=live lacks an API key", () => {
    const status = getLlmRuntimeStatus({
      LLM_MODE: "live",
    });
    expect(status.mode).toBe("offline");
    expect(status.configuredMode).toBe("live");
    expect(status.hasApiKey).toBe(false);
    expect(status.reason).toContain("falling back to Offline Demo");
  });

  it("uses custom GEMINI_MODEL and never leaks raw API key", () => {
    const secret = "AIzaSy-super-secret-value";
    const status = getLlmRuntimeStatus({
      GEMINI_API_KEY: secret,
      GEMINI_MODEL: "gemini-2.5-pro",
    });
    expect(status.model).toBe("gemini-2.5-pro");
    expect(JSON.stringify(status)).not.toContain(secret);
  });
});
