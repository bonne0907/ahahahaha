# アーキテクチャ・技術仕様

## 概要

本プロジェクトは HTML5 Canvas を使用した純粋な Vanilla JavaScript のゲームです。
フレームワーク・ライブラリ・ビルドツール・依存関係は一切ありません。

## ファイル構成

| ファイル | 役割 |
|---------|------|
| `index.html` | エントリーポイント。Canvas 要素（480×320px）を定義 |
| `script.js` | ゲームロジック全体（約280行） |
| `style.css` | Canvas の中央配置と余白リセットのみ |

## Canvas 仕様

| 項目 | 値 |
|------|-----|
| 幅 | 480px |
| 高さ | 320px |
| 背景色 | #ddd |

## script.js のモジュール構成

### 変数・定数

| グループ | 主な変数 |
|---------|---------|
| ボール | `x`, `y`, `dx`, `dy`, `ballRadius` |
| パドル | `paddleX`, `paddleWidth`, `paddleHeight` |
| ブロック | `bricks[][]`, `brickRowCount`, `brickColumnCount` |
| アイテム | `items[]` |
| ゲーム状態 | `score`, `lives`, `level`, `totalBricks` |

### 主要関数

| 関数 | 説明 |
|------|------|
| `setupLevel()` | レベルに応じてブロック配置・速度を初期化 |
| `resetBallAndPaddle(newLevel)` | ボールとパドルを初期位置にリセット |
| `collisionDetection()` | ブロック・アイテムとの衝突判定 |
| `activatePowerUp(type)` | パワーアップ効果を適用 |
| `drawBall()` | ボールを描画 |
| `drawPaddle()` | パドルを描画 |
| `drawBricks()` | ブロックを描画 |
| `drawItems()` | 落下中のアイテムを描画・移動 |
| `drawUI()` | スコア・ライフ・レベルを描画 |
| `draw()` | メインゲームループ（`requestAnimationFrame` で毎フレーム呼び出し） |

## ゲームループ

```
requestAnimationFrame(draw)
  └─ draw()
       ├─ clearRect (画面クリア)
       ├─ drawBricks()
       ├─ drawBall()
       ├─ drawPaddle()
       ├─ drawItems()
       ├─ drawUI()
       ├─ collisionDetection()
       ├─ 壁・パドル衝突処理
       ├─ パドル移動処理
       └─ ボール位置更新
```

## イベント

| イベント | ハンドラー | 処理内容 |
|---------|-----------|---------|
| `keydown` | `keyDownHandler` | 左右キーの押下フラグを立てる |
| `keyup` | `keyUpHandler` | 左右キーの押下フラグを下ろす |
| `mousemove` | `mouseMoveHandler` | マウス位置にパドルを追従させる |

## ブロックデータ構造

```js
bricks[column][row] = {
  x: number,      // 描画X座標
  y: number,      // 描画Y座標
  status: number  // 0: 破壊済み, 1: 通常, 2: 耐久ブロック
}
```

## アイテムデータ構造

```js
items[i] = {
  x: number,  // X座標
  y: number,  // Y座標（毎フレーム itemSpeed ずつ増加）
  type: string // 'paddle_wide'
}
```

## カラーパレット

| 要素 | カラーコード |
|------|------------|
| パドル | `#d5000d`（浦和レッド） |
| 通常ブロック | `#d5000d` |
| 耐久ブロック | `#333` |
| ボール | `#000` |
| アイテム | 白塗り + 黒枠（`#fff` / `#000`） |
| 背景 | `#ddd` |
