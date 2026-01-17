# React + Zustand + p5.js Todo List Demo

一個展示 React 結合 Zustand 狀態管理與 p5.js 粒子特效的待辦事項應用範例。

## 功能特色
- ⚡ **Zustand 狀態管理**: 簡潔的 Store 設計。
- 🎨 **p5.js 特效**: 完成任務時觸發五彩紙屑 (Confetti) 慶祝特效。
- 💎 **玻璃擬態 (Glassmorphism)**: 現代化深色 UI 風格。
- 📱 **響應式設計**: 支援各種裝置尺寸。
- ✅ **TypeScript**: 完整的型別定義。

## 專案結構
- `src/components`: UI 元件
- `src/store`: 狀態管理邏輯
- `src/effects`: p5.js 特效邏輯

## 快速開始
1. 安裝依賴: `npm install`
2. 啟動開發伺服器: `npm run dev`
3. 執行測試: `npm run test`

## 技術棧
- React 18
- Vite
- Zustand
- p5.js
- TailwindCSS
- Vitest

## 操作說明
- 輸入文字並按 Enter 或點擊 + 新增任務。
- 點擊任務文字或 Checkbox 標記完成，觸發特效。
- 點擊垃圾桶圖示刪除任務。
