# MENTE — Design Tokens

全画面共通のデザイントークン一覧。新画面追加時は `:root` にこれをコピーして使う。

---

## カラー

| トークン | 値 | 用途 |
|----------|----|------|
| `--color-bg` | `#fafaf8` | メイン背景 |
| `--color-surface` | `#f3f2ee` | カード・パネル背景 |
| `--color-ink` | `#1a1917` | メインテキスト・見出し |
| `--color-ink-light` | `#6b6960` | サブテキスト・ラベル |
| `--color-blue` | `#4a7aaa` | アクション・アクティブ状態 |
| `--color-blue-dark` | `#1a3a5c` | ホバー・強調 |
| `--color-amber` | `#b07830` | 警告・ジレンマ・業界注目度ゲージ |
| `--color-green` | `#2a6a4a` | 好調・プラス指標 |
| `--color-red` | `#9a2a2a` | 危険・マイナス指標 |
| `--color-border` | `rgba(26,25,23,0.1)` | 境界線 |

---

## タイポグラフィ

| トークン | 値 | 用途 |
|----------|----|------|
| `--font-heading` | `'Shippori Mincho', serif` | 日本語人名・店名・タイトル |
| `--font-numeric` | `'Syne', sans-serif` | 数値・ラベル・スコア |
| `--font-body` | `'Noto Sans JP', sans-serif` | 説明文・UI要素 |

Google Fonts読み込み例：
```html
<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;600&family=Syne:wght@400;600;700&family=Noto+Sans+JP:wght@300;400;500&display=swap" rel="stylesheet">
```

---

## スペーシング

| トークン | 値 |
|----------|----|
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `40px` |

---

## ボーダー・シャドウ

| トークン | 値 |
|----------|----|
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `16px` |
| `--shadow-sm` | `0 1px 4px rgba(0,0,0,0.06)` |
| `--shadow-md` | `0 4px 16px rgba(0,0,0,0.08)` |

---

## アニメーション

**ルール：fadeUpのみ使用する。**

```css
@keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
}

.fade-up {
    animation: fadeUp 0.3s ease forwards;
}
```

---

## オーバーレイ制御

`display:none` は禁止。必ず `opacity` + `pointer-events` で制御する。

```css
/* 非表示 */
.overlay {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
}

/* 表示 */
.overlay.is-active {
    opacity: 1;
    pointer-events: auto;
}
```

---

## `:root` テンプレート（新画面コピー用）

```css
:root {
    --color-bg:         #fafaf8;
    --color-surface:    #f3f2ee;
    --color-ink:        #1a1917;
    --color-ink-light:  #6b6960;
    --color-blue:       #4a7aaa;
    --color-blue-dark:  #1a3a5c;
    --color-amber:      #b07830;
    --color-green:      #2a6a4a;
    --color-red:        #9a2a2a;
    --color-border:     rgba(26,25,23,0.1);

    --font-heading:     'Shippori Mincho', serif;
    --font-numeric:     'Syne', sans-serif;
    --font-body:        'Noto Sans JP', sans-serif;

    --space-xs:  4px;
    --space-sm:  8px;
    --space-md:  16px;
    --space-lg:  24px;
    --space-xl:  40px;

    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 16px;

    --shadow-sm: 0 1px 4px rgba(0,0,0,0.06);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.08);
}
```
