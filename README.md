# 哪裡怪怪的？

`where-is-weird-game` 是一個手機優先的超短邏輯推理遊戲 MVP。玩家閱讀一段小案件、對照線索，從四個選項中找出不合理的地方。

## 遊戲特色

- 3 秒理解玩法：看故事、讀線索、找矛盾。
- 每關約 20 到 40 秒，適合短時間遊玩。
- 內建 10 題可推理案件，包含時間矛盾、地點矛盾、說詞衝突與不可能事件。
- 答錯只給提示，不直接公布答案。
- 結算頁會依答對題數給予偵探稱號。

## 本地開發

```bash
npm install
npm run dev
```

開發伺服器啟動後，打開終端機顯示的 localhost 網址即可遊玩。

## 建置

```bash
npm run build
```

建置輸出目錄是 `dist`。

## 部署到 Vercel

Vercel 專案名稱建議使用：

```text
where-is-weird-game
```

設定：

- Build Command: `npm run build`
- Output Directory: `dist`

若使用 Vercel CLI：

```bash
npm install -g vercel
vercel
vercel --prod
```

## 題庫結構

題庫位於 `src/data/cases.js`，每題格式如下：

```js
{
  id,
  title,
  story,
  clues,
  options,
  answer,
  explanation,
  hint
}
```

`answer` 是正確選項在 `options` 陣列中的索引，從 `0` 開始。

## 未來擴充方向

- 每日挑戰
- AI 自動生成題目
- 排行榜
- 分享功能
- 音效
- 成就系統
- 題庫 API
