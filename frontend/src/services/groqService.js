const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "openai/gpt-oss-120b";

const ENERGY_KEYWORDS =
  /\b(voltage|volt|current|amp|power|watt|battery|solar|transformer|phase|load|relay|energy|fault)\b/i;

const pick = (source = {}, fields = []) =>
  fields.reduce((result, field) => {
    if (source[field] !== undefined && source[field] !== null) result[field] = source[field];
    return result;
  }, {});

export const isEnergyQuestion = (question = "") => ENERGY_KEYWORDS.test(question);

export const summarizeEnergyData = (energyData = {}) => {
  const monitoring = energyData.monitoring || {};
  const phases = monitoring.phases || {};

  return {
    transformer: pick(monitoring.transformer, ["status", "voltage", "current", "power"]),
    phaseX: pick(phases.phaseX, ["voltage", "current", "power", "status"]),
    phaseY: pick(phases.phaseY, ["voltage", "current", "power", "status"]),
    battery: pick(monitoring.battery, ["voltage", "soc", "status"]),
    solar: pick(monitoring.solar, ["voltage", "prediction", "status"]),
    socket: pick(phases.socket, ["connectedTo", "power"]),
    weather: pick(energyData.weather, ["condition", "temperature", "rainProbability"]),
  };
};

export async function askGroq(question, energyData = {}) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  if (!apiKey) {
    console.warn("VITE_GROQ_API_KEY is not configured.");
    return "AI assistant unavailable";
  }

  const energyRelated = isEnergyQuestion(question);
  const offline = energyData.isOffline === true;
  const offlineNotice = "ESP32 is offline. Data may not be live.";
  const systemPrompt = energyRelated
    ? `You are an AI Smart Energy Assistant. Analyze the supplied energy data using simple engineering language. Keep the response short, mention detected faults, and recommend load balancing when required.${offline ? ` The ESP32 is offline and the values are last-known data. Include this exact warning: "${offlineNotice}"` : ""}`
    : "You are a helpful general-purpose assistant. Answer clearly and concisely.";
  const userPrompt = energyRelated
    ? `Energy Data:\n${JSON.stringify(summarizeEnergyData(energyData), null, 2)}\n\nQuestion:\n${question}`
    : question;

  try {
    const response = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.2,
        max_completion_tokens: 220,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Groq request failed (${response.status}): ${errorBody}`);
    }

    const result = await response.json();
    const text = result.choices?.[0]?.message?.content?.trim();
    if (!text) return "AI assistant unavailable";

    return energyRelated && offline && !text.includes(offlineNotice)
      ? `${offlineNotice}\n\n${text}`
      : text;
  } catch (error) {
    console.error("Groq assistant request failed:", error);
    return "AI assistant unavailable";
  }
}

export default askGroq;
