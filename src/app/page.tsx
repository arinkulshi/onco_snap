import { SYNTHETIC_PATIENTS } from "@/data/patients";
import { isPasswordProtectionEnabled } from "@/lib/auth";
import { getLlmRuntimeStatus } from "@/lib/llm-config";
import { OncoSnapWorkspace } from "@/components/OncoSnapWorkspace";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const llmStatus = getLlmRuntimeStatus();
  const passwordProtected = isPasswordProtectionEnabled();
  return (
    <OncoSnapWorkspace
      patients={SYNTHETIC_PATIENTS}
      llmStatus={llmStatus}
      passwordProtected={passwordProtected}
    />
  );
}
