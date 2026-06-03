const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_MODEL = "claude-haiku-4-5-20251001";

let _apiKey = "";

function setApiKey(key) {
  _apiKey = key.trim();
}

function getApiKey() {
  return _apiKey;
}

function hasApiKey() {
  return _apiKey.length > 0;
}

async function generateWithClaude(prompt) {
  if (!hasApiKey()) {
    throw new Error("APIキーが設定されていません。右上の「APIキー設定」ボタンから設定してください。");
  }

  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": _apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }]
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `APIエラー: ${response.status}`);
  }

  const data = await response.json();
  return data.content[0].text;
}
