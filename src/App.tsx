import { useState } from 'react';
import {
  AlertTriangle,
  FlaskConical,
  Gift,
  RotateCcw,
  Unlock,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { GameProvider, useGame } from './context/GameContext';
import { WorldMap } from './components/top/WorldMap';
import { BattleArena } from './components/top/BattleArena';
import { VictoryScreen } from './components/top/VictoryScreen';
import { CharacterPanel } from './components/bottom/CharacterPanel';
import { InventoryPanel } from './components/bottom/InventoryPanel';
import { CraftingPanel } from './components/bottom/CraftingPanel';
import { ItemTooltip } from './components/shared/ItemTooltip';
import { DragOverlay } from './components/shared/DragOverlay';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { RecipeBookModal } from './components/modals/RecipeBookModal';

function GameShell() {
  const {
    activeView,
    startLevel,
    returnToMap,
    isSoundOn,
    toggleSound,
    selectedStage,
    addRandomLoot,
    addCraftingPack,
    unlockAllLevels,
    resetGame,
    statusMessage,
    activeDrag,
    tooltipAnchor,
  } = useGame();

  const [isDevMenuOpen, setIsDevMenuOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#1a110b]">
      {/* TOP HALF (50% height — Dynamic Scene protected by ErrorBoundary) */}
      <header className="relative h-1/2 min-h-0 w-full border-b-[3px] border-[#8c662e] shadow-[0_3px_14px_rgba(0,0,0,0.65)]">
        {/* Discrete Top-Right Utility Bar: Sound, Reset/New Game, Collapsible Dev */}
        <div
          aria-label="Pasek narzędzi i ustawień"
          className="absolute top-1.5 right-2.5 z-30 flex flex-col items-end gap-1"
        >
          <div className="flex items-center gap-1 rounded-lg border border-[#967038]/85 bg-[#22160e]/92 p-1 shadow-lg backdrop-blur-xs">
            <button
              type="button"
              onClick={toggleSound}
              title={isSoundOn ? 'Wycisz dźwięk' : 'Włącz dźwięk'}
              aria-label={isSoundOn ? 'Wycisz dźwięk' : 'Włącz dźwięk'}
              className={`flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-[#3d291a] ${
                isSoundOn
                  ? 'text-[#e4cfa6] hover:text-[#ffe19c]'
                  : 'text-[#a3635c]'
              }`}
            >
              {isSoundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <div className="mx-0.5 h-4 w-[1px] bg-[#6e5028]" />

            <button
              type="button"
              onClick={() => setIsResetModalOpen(true)}
              title="Nowa Gra / Reset (czyści zapis)"
              aria-label="Nowa Gra / Reset"
              className="flex h-6 items-center gap-1 rounded px-1.5 text-[10px] font-semibold text-[#e6b3a8] transition-colors hover:bg-[#4a1c19] hover:text-[#ffd2c9]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <div className="mx-0.5 h-4 w-[1px] bg-[#6e5028]" />

            <button
              type="button"
              onClick={() => setIsDevMenuOpen((prev) => !prev)}
              title="Pokaż / ukryj narzędzia deweloperskie"
              className={`flex h-6 items-center gap-1 rounded px-2 text-[10px] font-bold tracking-wide uppercase transition-colors ${
                isDevMenuOpen
                  ? 'bg-[#5c4326] text-[#ffe8a3]'
                  : 'text-[#baa27c] hover:bg-[#382518] hover:text-[#f5e3be]'
              }`}
            >
              <Wrench className="h-3 w-3" />
              Dev
            </button>
          </div>

          {/* Collapsible Dev Tools Drawer (collapsed by default) */}
          {isDevMenuOpen && (
            <div className="flex flex-wrap items-center justify-end gap-1.5 rounded-lg border border-[#967038] bg-[#1e130c]/95 p-1.5 shadow-2xl">
              <button
                type="button"
                onClick={addRandomLoot}
                className="flex items-center gap-1 rounded-md border border-[#4ea867] bg-gradient-to-b from-[#2f7d46] to-[#1e572f] px-2 py-1 text-[11px] font-bold text-[#ecfff1] shadow-sm hover:brightness-110"
              >
                <Gift className="h-3 w-3" />
                + Losowy Loot
              </button>

              <button
                type="button"
                onClick={addCraftingPack}
                className="flex items-center gap-1 rounded-md border border-[#6ea2e0] bg-gradient-to-b from-[#2c5d99] to-[#1d3e69] px-2 py-1 text-[11px] font-bold text-[#edf6ff] shadow-sm hover:brightness-110"
              >
                <FlaskConical className="h-3 w-3" />
                + Paczka Craftingu
              </button>

              <button
                type="button"
                onClick={() => {
                  unlockAllLevels();
                  setIsDevMenuOpen(false);
                }}
                className="flex items-center gap-1 rounded-md border border-[#d69e36] bg-gradient-to-b from-[#8c6118] to-[#5e3e0c] px-2 py-1 text-[11px] font-bold text-[#fff4d4] shadow-sm hover:brightness-110"
              >
                <Unlock className="h-3 w-3" />
                Odblokuj wszystkie poziomy
              </button>
            </div>
          )}
        </div>

        {/* Transient status toast */}
        {statusMessage && (
          <div className="pointer-events-none absolute top-11 left-1/2 z-40 -translate-x-1/2 rounded-lg border border-[#d4aa57] bg-[#21150c]/95 px-3.5 py-1 text-xs font-semibold text-[#fae7bd] shadow-xl">
            {statusMessage}
          </div>
        )}

        {/* Active Top Scene wrapped in ErrorBoundary */}
        <ErrorBoundary onRecoverToMap={returnToMap}>
          {activeView === 'map' && (
            <WorldMap
              selectedStageId={selectedStage.id}
              onSelectStage={(node) => startLevel(node.id)}
            />
          )}
          {activeView === 'arena' && <BattleArena />}
          {activeView === 'victory' && <VictoryScreen />}
        </ErrorBoundary>
      </header>

      {/* BOTTOM HALF (50% height — Permanent 3-Column RPG Cockpit) */}
      <main className="cockpit-wood-bg h-1/2 min-h-0 w-full p-2 2xl:p-3.5">
        <div className="grid h-full min-h-0 grid-cols-[1.06fr_1.1fr_0.94fr] gap-2 2xl:gap-3.5">
          <CharacterPanel />
          <InventoryPanel />
          <CraftingPanel />
        </div>
      </main>

      {/* New Game / Reset Confirmation Modal */}
      {isResetModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Potwierdzenie nowej gry"
          onClick={() => setIsResetModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="wood-card w-full max-w-sm rounded-xl border-2 border-[#c95742] p-5 text-center shadow-2xl"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#e06652] bg-[#451714] text-[#ff9b8c]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2 className="font-fantasy text-base font-bold text-[#fae5bc] uppercase">
              Nowa Gra / Reset
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#d4bfa0]">
              Czy na pewno chcesz wyczyścić cały zapis w <code>localStorage</code>?
              Utracisz aktualny poziom Ashe, ekwipunek, odkryte przepisy i postęp kampanii.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsResetModalOpen(false)}
                className="iron-button h-9 rounded-lg text-xs font-bold uppercase"
              >
                Anuluj
              </button>
              <button
                type="button"
                onClick={() => {
                  resetGame();
                  setIsResetModalOpen(false);
                  setIsDevMenuOpen(false);
                }}
                className="flex h-9 items-center justify-center gap-1.5 rounded-lg border-2 border-[#f87171] bg-gradient-to-b from-[#b91c1c] to-[#7f1d1d] text-xs font-extrabold text-white uppercase shadow hover:brightness-110"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Resetuj grę
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Fixed Overlays */}
      <ItemTooltip anchor={tooltipAnchor} />
      <DragOverlay activeDrag={activeDrag} />
      <RecipeBookModal />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameShell />
    </GameProvider>
  );
}
