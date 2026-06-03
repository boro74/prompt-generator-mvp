# FP向けプロンプト自動生成ツール

スライダーUIでAIへの指示パラメータを直感的に調整し、FP向け業務プロンプトをリアルタイムで生成するデモツール。

## 使い方

1. テンプレートを選択（ライフプラン説明 / 会議議事録 / 金融商品説明文）
2. 変数（お客様プロフィールなど）を入力
3. スライダーでトーン・専門度・長さ・具体例度を調整
4. 「コピー」でプロンプトをコピー、または「Claudeで実行」でAI回答を取得

## Claude APIキーについて

「APIキー設定」ボタンからAnthropicのAPIキーを入力してください。  
キーはブラウザのメモリにのみ保存され、外部には送信されません。  
このツールはデモ用途（クローズドなコンサルセッション）を想定しています。

## デモURL

[https://boro74.github.io/prompt-generator-mvp/](https://boro74.github.io/prompt-generator-mvp/)

## 技術仕様

- HTML / CSS / Vanilla JavaScript（サーバー不要）
- Claude API（claude-haiku-4-5-20251001）
- localStorage でお気に入り保存
- GitHub Pages でホスティング

## ライセンス

Private - Nabetani Shuhei / Money Management
