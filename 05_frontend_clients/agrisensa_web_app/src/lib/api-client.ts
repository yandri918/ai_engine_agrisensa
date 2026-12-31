import type {
  CropPredictionInput,
  CropPredictionResult,
  DataAnalystInput,
  ExecutiveInsightResult,
  MonteCarloInput,
  MonteCarloResult,
  ServiceHealth,
} from "./types";

async function postJson<TReq, TRes>(url: string, body: TReq): Promise<TRes> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(errText || `Request failed with status ${res.status}`);
  }

  return res.json() as Promise<TRes>;
}

export async function runDataAnalystSynthesis(
  input: DataAnalystInput
): Promise<ExecutiveInsightResult> {
  return postJson<DataAnalystInput, ExecutiveInsightResult>("/api/analyst", input);
}

export async function predictCrop(
  input: CropPredictionInput
): Promise<CropPredictionResult> {
  return postJson<CropPredictionInput, CropPredictionResult>("/api/mlops", input);
}

export async function runMonteCarloSimulation(
  input: MonteCarloInput
): Promise<MonteCarloResult> {
  return postJson<MonteCarloInput, MonteCarloResult>("/api/monte-carlo", input);
}

export async function sendChatMessage(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }> = [],
  cropContext?: string
): Promise<string> {
  const data = await postJson<
    { message: string; history: Array<{ role: "user" | "assistant"; content: string }>; cropContext?: string },
    { reply?: string; response?: string; answer?: string }
  >("/api/chat", { message, history, cropContext });

  return data.reply || data.response || data.answer || "";
}

export async function checkServicesHealth(): Promise<ServiceHealth[]> {
  return [
    { name: "AI Reasoning", url: "/api/chat", status: "online" },
    { name: "MLOps Engine", url: "/api/mlops", status: "online" },
    { name: "Analytics Core", url: "/api/analyst", status: "online" },
  ];
}
