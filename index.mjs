import crypto from "crypto";
import fetch from "node-fetch";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

function verifySignature(event) {
  const signature = event.headers["x-hub-signature-256"];
  if (!signature) return false;

  const body = event.body;
  const hmac = crypto
    .createHmac("sha256", WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  const expectedSig = `sha256=${hmac}`;
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSig)
  );
}

export const handler = async (event) => {
  if (!verifySignature(event)) {
    return { statusCode: 401, body: "Invalid signature" };
  }

  const payload = JSON.parse(event.body);
  const action = payload.action;
  const pr = payload.pull_request;

  if (["opened", "synchronize"].includes(action) && pr) {
    const title = pr.title;
    const body = pr.body || "";
    const commentsUrl = pr.comments_url;

    // Gemini API request
    const prompt = `Review this GitHub Pull Request:\n\nTitle: ${title}\n\nDescription: ${body}`;

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    let review = "Thanks for the PR! Couldn’t generate review.";
    if (geminiRes.ok) {
      const data = await geminiRes.json();
      try {
        review = data.candidates[0].content.parts[0].text;
      } catch (err) {
        console.error("Gemini parse error:", err);
      }
    }

    // Post comment back to GitHub
    await fetch(commentsUrl, {
      method: "POST",
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github.v3+json",
      },
      body: JSON.stringify({ body: review }),
    });
  }

  return { statusCode: 200, body: "Processed" };
};
