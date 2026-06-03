const toneMap = [
  "とても親しみやすい口語で、友人に話しかけるような",
  "とても親しみやすい口語で、友人に話しかけるような",
  "やや親しみやすく、わかりやすい言葉で",
  "やや親しみやすく、わかりやすい言葉で",
  "中立的なトーンで、読みやすく",
  "中立的なトーンで、読みやすく",
  "丁寧なビジネス語で",
  "丁寧なビジネス語で",
  "格式あるフォーマルな文体で",
  "格式あるフォーマルな文体で",
  "格式あるフォーマルな文体で"
];

const expertMap = [
  "金融知識ゼロの初心者でもわかるよう、専門用語を一切使わずに",
  "金融知識ゼロの初心者でもわかるよう、専門用語を一切使わずに",
  "基本的な金融用語は使いつつ、わかりやすく",
  "基本的な金融用語は使いつつ、わかりやすく",
  "一般的な社会人向けに",
  "一般的な社会人向けに",
  "FPや金融の基礎知識がある読者向けに",
  "FPや金融の基礎知識がある読者向けに",
  "CFP・金融アドバイザーなどの専門家向けに、専門用語を積極的に使って",
  "CFP・金融アドバイザーなどの専門家向けに、専門用語を積極的に使って",
  "CFP・金融アドバイザーなどの専門家向けに、専門用語を積極的に使って"
];

const lengthMap = [
  "50字以内で簡潔に",
  "50字以内で簡潔に",
  "100〜150字程度で",
  "100〜150字程度で",
  "200〜300字程度で",
  "200〜300字程度で",
  "400〜500字程度で",
  "400〜500字程度で",
  "600字以上、できるだけ詳しく",
  "600字以上、できるだけ詳しく",
  "600字以上、できるだけ詳しく"
];

const exampleMap = [
  "概念的・抽象的な説明で",
  "概念的・抽象的な説明で",
  "概念的・抽象的な説明で",
  "必要に応じて具体例を交えながら",
  "必要に応じて具体例を交えながら",
  "必要に応じて具体例を交えながら",
  "具体例を積極的に使って",
  "具体例を積極的に使って",
  "実際の数字・ケーススタディ・具体例を豊富に使って",
  "実際の数字・ケーススタディ・具体例を豊富に使って",
  "実際の数字・ケーススタディ・具体例を豊富に使って"
];

let currentTemplate = null;
let currentVariables = {};

function getSliderValues() {
  return {
    tone: parseInt(document.getElementById("slider-tone").value),
    expertise: parseInt(document.getElementById("slider-expertise").value),
    length: parseInt(document.getElementById("slider-length").value),
    examples: parseInt(document.getElementById("slider-examples").value)
  };
}

function buildPrompt() {
  if (!currentTemplate) return "";
  const v = getSliderValues();
  let prompt = currentTemplate.basePrompt;

  prompt = prompt.replace("{tone_instruction}", toneMap[v.tone]);
  prompt = prompt.replace("{expertise_instruction}", expertMap[v.expertise]);
  prompt = prompt.replace("{length_instruction}", lengthMap[v.length]);
  prompt = prompt.replace("{example_instruction}", exampleMap[v.examples]);

  currentTemplate.variables.forEach(variable => {
    const val = currentVariables[variable.key] || `（${variable.label}を入力）`;
    prompt = prompt.replace(new RegExp(`\\{${variable.key}\\}`, "g"), val);
  });

  return prompt;
}

function updatePrompt() {
  const prompt = buildPrompt();
  document.getElementById("generated-prompt").value = prompt;
}

function renderTemplateList() {
  const container = document.getElementById("template-list");
  container.innerHTML = TEMPLATES.map(t => `
    <button class="template-btn${currentTemplate && currentTemplate.id === t.id ? " active" : ""}" data-id="${t.id}">
      <strong>${t.name}</strong><br>
      <small style="color:#888">${t.description}</small>
    </button>
  `).join("");

  container.querySelectorAll(".template-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectTemplate(btn.dataset.id);
    });
  });
}

function renderVariablesForm() {
  const form = document.getElementById("variables-form");
  if (!currentTemplate) {
    form.innerHTML = '<p style="color:#aaa;font-size:0.85rem;">テンプレートを選択してください</p>';
    return;
  }
  form.innerHTML = currentTemplate.variables.map(v => `
    <label>${v.label}</label>
    ${v.type === "textarea"
      ? `<textarea id="var-${v.key}" placeholder="${v.placeholder}" rows="3"></textarea>`
      : `<input type="text" id="var-${v.key}" placeholder="${v.placeholder}" />`
    }
  `).join("");

  currentTemplate.variables.forEach(v => {
    const el = document.getElementById(`var-${v.key}`);
    if (el) {
      if (currentVariables[v.key]) el.value = currentVariables[v.key];
      el.addEventListener("input", () => {
        currentVariables[v.key] = el.value;
        updatePrompt();
      });
    }
  });
}

function selectTemplate(id) {
  currentTemplate = TEMPLATES.find(t => t.id === id);
  currentVariables = {};
  renderTemplateList();
  renderVariablesForm();
  updatePrompt();
}

function initSliders() {
  ["slider-tone", "slider-expertise", "slider-length", "slider-examples"].forEach(id => {
    document.getElementById(id).addEventListener("input", updatePrompt);
  });
}

function initApiKeyModal() {
  const modal = document.getElementById("api-key-modal");
  document.getElementById("api-key-btn").addEventListener("click", () => {
    modal.classList.remove("hidden");
  });
  document.getElementById("api-key-cancel").addEventListener("click", () => {
    modal.classList.add("hidden");
  });
  document.getElementById("api-key-save").addEventListener("click", () => {
    const key = document.getElementById("api-key-input").value;
    setApiKey(key);
    modal.classList.add("hidden");
    document.getElementById("api-key-btn").textContent = "🔑 APIキー設定済み";
  });
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.classList.add("hidden");
  });
}

function initCopyButton() {
  document.getElementById("copy-btn").addEventListener("click", () => {
    const text = document.getElementById("generated-prompt").value;
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById("copy-btn");
      btn.textContent = "✅ コピー済み";
      setTimeout(() => { btn.textContent = "📋 コピー"; }, 2000);
    });
  });
}

function initExecuteButton() {
  document.getElementById("execute-btn").addEventListener("click", async () => {
    const prompt = document.getElementById("generated-prompt").value;
    if (!prompt) return alert("プロンプトが空です。テンプレートを選択してください。");

    const responseBox = document.getElementById("claude-response");
    const btn = document.getElementById("execute-btn");

    responseBox.innerHTML = "⏳ Claudeが考えています...";
    responseBox.classList.add("loading");
    btn.disabled = true;

    try {
      const result = await generateWithClaude(prompt);
      responseBox.classList.remove("loading");
      responseBox.textContent = result;
    } catch (err) {
      responseBox.classList.remove("loading");
      responseBox.innerHTML = `<span style="color:#e53e3e">⚠️ エラー: ${err.message}</span>`;
    } finally {
      btn.disabled = false;
    }
  });
}

function initSaveFavoriteButton() {
  document.getElementById("save-favorite-btn").addEventListener("click", () => {
    const prompt = document.getElementById("generated-prompt").value;
    if (!prompt) return alert("プロンプトが空です。");
    const name = prompt(
      "お気に入りの名前を入力してください",
      currentTemplate ? currentTemplate.name : "プロンプト"
    );
    if (name === null) return;
    saveFavorite({
      name: name || (currentTemplate ? currentTemplate.name : "プロンプト"),
      prompt,
      templateId: currentTemplate?.id,
      variables: { ...currentVariables },
      sliderValues: getSliderValues()
    });
    renderFavorites(loadFavorite);
  });
}

function loadFavorite(fav) {
  if (fav.templateId) selectTemplate(fav.templateId);
  if (fav.variables) {
    currentVariables = { ...fav.variables };
    renderVariablesForm();
  }
  if (fav.sliderValues) {
    document.getElementById("slider-tone").value = fav.sliderValues.tone;
    document.getElementById("slider-expertise").value = fav.sliderValues.expertise;
    document.getElementById("slider-length").value = fav.sliderValues.length;
    document.getElementById("slider-examples").value = fav.sliderValues.examples;
  }
  updatePrompt();
}

document.addEventListener("DOMContentLoaded", () => {
  renderTemplateList();
  renderVariablesForm();
  initSliders();
  initApiKeyModal();
  initCopyButton();
  initExecuteButton();
  initSaveFavoriteButton();
  renderFavorites(loadFavorite);

  selectTemplate("lifeplan");
});
