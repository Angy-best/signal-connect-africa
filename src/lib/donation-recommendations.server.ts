import { createResponsesCall } from "./ai/responses.ts";

const model = "openai/gpt-6-astra";
const baseURL = "https://ai.gateway.lovable.dev/v1";

const programmeContext = `Signal Connect Africa offerings:
- Education and Training: practical learning programmes and skills development for people in underserved communities.
- Learning Support: financial assistance, scholarships, and educational materials that help learners access and continue education.
- Community Outreach: direct support for underserved communities, shaped around the needs people share.
- EMCON2026: an education-support initiative bringing scholarships and essential learning materials to underserved communities; its goal is to reach 2,500 learners across 5 countries.
- Signal Desk: a digital workspace for professionals to manage projects, tasks, collaboration, and virtual meetings.
- Ways to get involved: donate, volunteer skills, partner as an organisation, or ask about a programme.`;

type RecommendationResult = { text: string | null; error: string | null; status: number };

function readUpstreamMessage(error: unknown): string | undefined {
  if (error == null || typeof error !== "object" || !("responseBody" in error)) return undefined;
  const body = error.responseBody;
  if (typeof body !== "string") return undefined;
  try {
    const payload: unknown = JSON.parse(body);
    if (payload != null && typeof payload === "object" && "message" in payload && typeof payload.message === "string") {
      return payload.message.slice(0, 500);
    }
    if (payload != null && typeof payload === "object" && "error" in payload && payload.error != null && typeof payload.error === "object" && "message" in payload.error && typeof payload.error.message === "string") {
      return payload.error.message.slice(0, 500);
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function readStatusCode(error: unknown): number | undefined {
  if (error == null || typeof error !== "object" || !("statusCode" in error)) return undefined;
  return typeof error.statusCode === "number" ? error.statusCode : undefined;
}

export async function recommendDonationNextSteps(request: Request, visitorNeeds: string): Promise<RecommendationResult> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) {
    return { text: null, error: "Recommendations are temporarily unavailable because AI access is not configured.", status: 401 };
  }

  try {
    const call = createResponsesCall(
      request,
      { baseURL, apiKey, model },
      [
        {
          role: "system",
          content: `You help visitors find the right Signal Connect Africa programme. Use only the supplied programme facts; do not invent eligibility, prices, locations, contact details, or promises. If the request is outside these offerings, say so briefly and suggest contacting signalconnectafricaofficial@gmail.com. Recommend the best fit, explain why in one sentence, then give two practical next steps. Be warm, concise, and clear. Do not ask for sensitive personal information.\n\n${programmeContext}`,
        },
        { role: "user", content: visitorNeeds },
      ],
    );
    const text = (await call.result.text).trim();
    if (!text) {
      return { text: null, error: "We couldn’t provide a recommendation for that request. Please contact signalconnectafricaofficial@gmail.com for help.", status: 422 };
    }
    return { text, error: null, status: 200 };
  } catch (error) {
    console.error("Signal Connect Africa recommendation request failed", error);
    const status = readStatusCode(error);
    const upstreamMessage = readUpstreamMessage(error);
    if (status === 401) return { text: null, error: "AI recommendations are unavailable because access is not configured correctly.", status };
    if (status === 402 || status === 403) return { text: null, error: upstreamMessage ?? "AI recommendations are temporarily unavailable. Please try again later.", status };
    if (status === 404) return { text: null, error: upstreamMessage ?? "The recommendation service is unavailable right now.", status };
    if (status === 429) return { text: null, error: upstreamMessage ?? "Recommendations are busy right now. Please try again later.", status };
    if (status && status >= 500) return { text: null, error: upstreamMessage ?? "Recommendations could not be generated right now. Please try again later.", status };
    return { text: null, error: "Recommendations could not be generated right now. Please try again later or contact signalconnectafricaofficial@gmail.com.", status: 500 };
  }
}