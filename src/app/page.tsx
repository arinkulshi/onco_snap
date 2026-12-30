import { SYNTHETIC_PATIENTS } from "@/data/patients";
import { getLlmRuntimeStatus } from "@/lib/llm-config";
import { OncoSnapWorkspace } from "@/components/OncoSnapWorkspace";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const llmStatus = getLlmRuntimeStatus();
  return <OncoSnapWorkspace patients={SYNTHETIC_PATIENTS} llmStatus={llmStatus} />;
}
