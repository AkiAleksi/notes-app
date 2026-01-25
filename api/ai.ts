import type { VercelRequest, VercelResponse } from "@vercel/node";

interface AIRequest {
  action: "summarize" | "continue" | "improve" | "suggest-tags";
  content: string;
  tags?: string[];
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Anthropic API key not configured" });
  }

  try {
    const { action, content, tags } = req.body as AIRequest;

    if (!action || !content) {
      return res.status(400).json({ error: "Missing action or content" });
    }

    let prompt = "";
    let maxTokens = 1024;

    switch (action) {
      case "summarize":
        prompt = `Tiivistä seuraava teksti 2-3 lauseeseen suomeksi. Ole ytimekäs mutta säilytä oleellinen sisältö.\n\nTeksti:\n${content}\n\nTiivistelmä:`;
        maxTokens = 200;
        break;
      case "continue":
        prompt = `Jatka seuraavaa tekstiä luonnollisesti suomeksi. Kirjoita 2-4 lausetta jotka sopivat kontekstiin.\n\nTeksti:\n${content}\n\nJatko:`;
        maxTokens = 300;
        break;
      case "improve":
        prompt = `Paranna seuraavan tekstin kirjoitusasua suomeksi. Korjaa kielioppivirheet, paranna sanavalikoimaa ja tee tekstistä sujuvampaa. Palauta vain parannettu teksti.\n\nAlkuperäinen teksti:\n${content}\n\nParannettu teksti:`;
        maxTokens = 1500;
        break;
      case "suggest-tags":
        prompt = `Analysoi seuraava muistiinpano ja ehdota 3-5 relevanttia tagia. Palauta tagit pilkulla erotettuna, pienillä kirjaimilla, ilman #-merkkiä.${tags?.length ? ` Älä ehdota näitä jo käytössä olevia tageja: ${tags.join(", ")}` : ""}\n\nMuistiinpano:\n${content}\n\nTagit:`;
        maxTokens = 100;
        break;
      default:
        return res.status(400).json({ error: "Unknown action" });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return res.status(response.status).json({ error });
    }

    const data = (await response.json()) as {
      content: Array<{ text: string }>;
    };
    const result = data.content[0]?.text || "";

    return res.json({ result });
  } catch (error) {
    return res.status(500).json({ error: String(error) });
  }
}
