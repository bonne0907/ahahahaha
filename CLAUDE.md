# MENTE 開発ルール

## プロジェクト概要
メンズエステ経営シミュレーション（React Native / Expo）
概念・企画の詳細は @docs/CONCEPT.md を参照。

## 完成済み画面
- メイン営業画面（MENTE_main.html）
- セラピスト管理画面（MENTE_therapist.html）
- ブランディング画面（MENTE_branding.html）

## コーディングルール
- 既存ファイルを必ず確認してから書く。推測で書かない
- 1タスク1ファイル。複数ファイルを同時に変更しない
- ダミーデータはフロントエンドのみ（API・DB不要）
- アニメーション：fadeUp（0.3s ease）のみ
- オーバーレイ：opacity+pointer-eventsで制御（display:none禁止）
- コメントは日本語・最小限

## デザイントークン
詳細は @docs/DESIGN_TOKENS.md を参照。

- 背景: `#fafaf8` / `#f3f2ee`
- 青: `#4a7aaa` / `#1a3a5c`
- アンバー: `#b07830`
- フォント: Shippori Mincho（見出し）/ Syne（数値）/ Noto Sans JP（本文）

## 出力形式
- 変更箇所のみdiffで出力（ファイル全体を出力しない）
- 説明文は不要。コードのみ返す

## 依頼形式
```
【画面名】
【追加・変更内容】（箇条書き）
【参照すべき既存コンポーネント】（あれば）
```
