# 專案指引 (Project Guidelines)

## 環境設定 (Environment Setup)
- Node.js (v18+)
- Package Manager: npm

## 常用指令 (Common Commands)
- **安裝依賴**: `npm install`
- **啟動開發**: `npm run dev`
- **建置專案**: `npm run build`
- **單元測試**: `npm run test`
- **預覽建置**: `npm run preview`

## 專案架構 (Structure)
- `/src`
  - `/components`: UI 元件 (TodoList, input, etc.)
  - `/store`: Zustand 狀態管理
  - `/effects`: p5.js sketch 邏輯
- `spec.md`: 系統規格書
- `todolist.md`: 開發進度追蹤
