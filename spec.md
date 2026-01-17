# 專案規格書 (Specification)

## 1. 架構與選型
- **前端框架**: React 18+ (使用 Vite 建置)
- **語言**: TypeScript
- **狀態管理**: Zustand (輕量級、Hook-based)
- **視覺特效**: p5.js (透過 react-p5 整合)
- **樣式系統**: TailwindCSS (快速開發、現代化 UI)
- **測試框架**: Vitest + React Testing Library (單元測試)

## 2. 資料模型 (Data Model)
```typescript
interface Todo {
  id: string;          // UUID
  text: string;        // 待辦事項內容
  completed: boolean;  // 完成狀態
  createdAt: number;   // 建立時間 (Timestamp)
}

interface TodoStore {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
  // 特效觸發標記 (用於通知 p5)
  lastCompletedId: string | null; 
  resetEffectTrigger: () => void;
}
```

## 3. 關鍵流程 (Key Flows)
1.  **新增項目**: 使用者輸入文字 -> 按下 Enter/新增按鈕 -> Store `addTodo` -> UI 更新列表。
2.  **切換狀態**: 使用者點擊 Checkbox -> Store `toggleTodo` -> 若狀態變為 `completed` -> 更新 `lastCompletedId` -> p5 偵測到變化觸發特效。
3.  **刪除項目**: 使用者點擊刪除按鈕 -> Store `removeTodo` -> UI 移除項目。

## 4. 虛擬碼 (Pseudocode)

### Zustand Store
```javascript
create((set) => ({
  todos: [],
  lastCompletedId: null,
  addTodo: (text) => set((state) => ({ 
    todos: [...state.todos, { id: uuid(), text, completed: false }] 
  })),
  toggleTodo: (id) => set((state) => {
    const newTodos = state.todos.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    const justCompleted = newTodos.find(t => t.id === id && t.completed);
    return { 
      todos: newTodos, 
      lastCompletedId: justCompleted ? id : state.lastCompletedId 
    };
  }),
  resetEffectTrigger: () => set({ lastCompletedId: null })
}))
```

### p5 Sketch
```javascript
let particles = [];

setup = (p5) => {
  p5.createCanvas(windowWidth, windowHeight);
  // 設定全螢幕背景，z-index -1
}

draw = (p5) => {
  p5.clear();
  // 更新並繪製現有粒子
  particles.forEach(p => p.update().draw());
}

// 監聽 React 組件傳入的 props (completedTrigger)
updateWithProps = (props) => {
  if (props.trigger) {
    spawnConfetti();
  }
}
```

## 5. 系統脈絡圖 (System Context Diagram)
```mermaid
graph TD
    User((使用者))
    WebApp[React App]
    Store[Zustand Store]
    Canvas[p5.js Canvas]
    
    User -->|輸入/點擊| WebApp
    WebApp -->|Dispatch| Store
    Store -->|State Update| WebApp
    Store -->|Trigger Effect| Canvas
    Canvas -->|Visuals| User
```

## 6. 容器/部署概觀
- **開發環境**: 本機 Node.js 環境。
- **建置產物**: 靜態檔案 (HTML/CSS/JS)。
- **部署**: 可部署至 GitHub Pages, Vercel, 或任何靜態網站託管服務。

## 7. 模組關係圖 (Frontend)
```mermaid
graph TD
    App --> Layout
    Layout --> BackgroundEffect
    Layout --> TodoContainer
    TodoContainer --> TodoInput
    TodoContainer --> TodoList
    TodoList --> TodoItem
    TodoItem --> useStore
    TodoInput --> useStore
    BackgroundEffect --> useStore
```

## 8. 序列圖 (Sequence Diagram: 完成任務)
```mermaid
sequenceDiagram
    participant User
    participant TodoItem
    participant Store
    participant BackgroundEffect
    
    User->>TodoItem: 點擊完成
    TodoItem->>Store: toggleTodo(id)
    Store-->>TodoItem: 更新完成狀態 (UI變更)
    Store-->>BackgroundEffect: lastCompletedId 變更
    BackgroundEffect->>BackgroundEffect: 觸發 spawnParticles()
    BackgroundEffect-->>User: 顯示慶祝特效
```

## 9. ER 圖 (資料關聯)
本專案為前端應用，主要資料為 Todo 物件。
```mermaid
erDiagram
    TODO {
        string id PK
        string text
        boolean completed
        number createdAt
    }
```

## 10. 類別圖 (關鍵類別/介面)
```mermaid
classDiagram
    class Todo {
        +String id
        +String text
        +Boolean completed
        +Number createdAt
    }
    class Store {
        +Todo[] todos
        +String lastCompletedId
        +addTodo(text)
        +toggleTodo(id)
        +removeTodo(id)
        +resetEffectTrigger()
    }
    Store "1" o-- "*" Todo
```

## 11. 流程圖 (Flowchart: 新增任務)
```mermaid
flowchart TD
    Start([開始]) --> Input{輸入文字?}
    Input -->|Yes| PressEnter{按下 Enter?}
    PressEnter -->|Yes| CreateTodo[建立 Todo 物件]
    CreateTodo --> UpdateStore[更新 Store]
    UpdateStore --> UpdateUI[更新 UI列表]
    UpdateUI --> End([結束])
    PressEnter -->|No| Wait[等待輸入]
    Input -->|No| Wait
```

## 12. 狀態圖 (State Diagram: Todo Item)
```mermaid
stateDiagram-v2
    [*] --> Active: 建立
    Active --> Completed: 點擊完成
    Completed --> Active: 取消完成
    Active --> Deleted: 刪除
    Completed --> Deleted: 刪除
    Deleted --> [*]
```
