const TEMPLATES = [
  {
    id: "lifeplan",
    name: "ライフプラン概要説明",
    description: "お客様にライフプランを説明するテキストを作成",
    variables: [
      { key: "customer_profile", label: "お客様プロフィール", placeholder: "例: 35歳・会社員・年収500万・子供2人", type: "text" },
      { key: "consultation_theme", label: "相談テーマ", placeholder: "例: 老後資金の準備", type: "text" }
    ],
    basePrompt: `以下の条件のお客様に対して、ライフプランの概要を説明するテキストを作成してください。

お客様: {customer_profile}
相談テーマ: {consultation_theme}

{tone_instruction}、{length_instruction}で、
{expertise_instruction}説明してください。
{example_instruction}`
  },
  {
    id: "meeting",
    name: "会議議事録・報告書作成",
    description: "会議メモをもとに議事録や報告書を作成",
    variables: [
      { key: "document_type", label: "文書種別", placeholder: "例: 議事録 / 活動報告書 / 提案書サマリー", type: "text" },
      { key: "meeting_name", label: "会議名", placeholder: "例: KFSC月次理事会", type: "text" },
      { key: "meeting_date", label: "日時", placeholder: "例: 2026年6月4日 15:00〜16:30", type: "text" },
      { key: "participants", label: "参加者", placeholder: "例: 理事長・副理事長・事務局長", type: "text" },
      { key: "raw_notes", label: "会議メモ（箇条書きでOK）", placeholder: "・○○について決定\n・○○のアクションを○○が担当", type: "textarea" }
    ],
    basePrompt: `以下の会議メモをもとに、{document_type}を作成してください。

会議名: {meeting_name}
日時: {meeting_date}
参加者: {participants}
主な内容（メモ）:
{raw_notes}

{tone_instruction}、{length_instruction}で、
{expertise_instruction}まとめてください。
決定事項・アクションアイテムを明確に分けて記載してください。`
  },
  {
    id: "product",
    name: "金融商品・サービス説明文",
    description: "金融商品・サービスのお客様向け説明文を作成",
    variables: [
      { key: "product_name", label: "商品名", placeholder: "例: iDeCo（個人型確定拠出年金）", type: "text" },
      { key: "main_benefits", label: "主なメリット（箇条書き）", placeholder: "・掛け金全額が所得控除\n・運用益が非課税\n・受取時も税優遇", type: "textarea" },
      { key: "cautions", label: "注意点・リスク", placeholder: "例: 60歳まで引き出し不可・元本割れリスクあり", type: "textarea" }
    ],
    basePrompt: `以下の金融商品・サービスについて、お客様向けの説明文を作成してください。

商品名: {product_name}
主なメリット:
{main_benefits}
注意点:
{cautions}

{tone_instruction}、{length_instruction}で、
{expertise_instruction}説明してください。
{example_instruction}
難しい専門用語には簡単な説明を付け加えてください。`
  }
];
