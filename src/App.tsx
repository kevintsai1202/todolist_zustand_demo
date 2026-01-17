import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { BackgroundEffect } from './effects/BackgroundEffect';

function App() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground relative overflow-x-hidden flex justify-center selection:bg-primary/30 selection:text-white">
      <BackgroundEffect />
      {/* Background Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent" />

      <div className="w-full max-w-2xl px-6 py-20 z-10 flex flex-col h-full">
        <header className="mb-12 relative">
          <h1 className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-br from-white via-white/80 to-white/30 mb-2 tracking-tighter drop-shadow-sm">
            Focus
          </h1>
          <p className="text-xl text-muted-foreground/60 font-light tracking-wide">
            Clear your mind, one task at a time.
          </p>
        </header>

        <main className="flex-1">
          <TodoInput />
          <TodoList />
        </main>

        <footer className="mt-12 text-center text-xs text-muted-foreground/20 font-mono">
          PRESS ENTER TO ADD • CLICK TO COMPLETE
        </footer>
      </div>
    </div>
  )
}

export default App
