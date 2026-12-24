import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Eye,
  Flame,
  FlaskConical,
  HelpCircle,
  Layers,
  Moon,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { SPECIAL_RECIPES } from '../../engine/crafting';

type ModalTab = 'recipes' | 'rules';

export function RecipeBookModal() {
  const {
    isRecipeBookOpen,
    setRecipeBookOpen,
    discoveredRecipes,
    discoverAllRecipes,
    mixCount,
  } = useGame();

  const [activeTab, setActiveTab] = useState<ModalTab>('recipes');

  useEffect(() => {
    if (!isRecipeBookOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRecipeBookOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isRecipeBookOpen, setRecipeBookOpen]);

  if (!isRecipeBookOpen) return null;

  const discoveredCount = discoveredRecipes.size;
  const totalCount = SPECIAL_RECIPES.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Księga Przepisów"
      onClick={() => setRecipeBookOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="wood-card flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-[#b88d42] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
      >
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b-2 border-[#7d5b29] bg-gradient-to-r from-[#2b1c12] via-[#3a2618] to-[#2b1c12] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4aa57] bg-[#4b3119] text-[#f5d078] shadow-inner">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-fantasy text-base font-bold tracking-wider text-[#fae6bc] uppercase">
                Księga Przepisów i Alchemii
              </h2>
              <p className="font-numeric text-[11px] text-[#cbb38a]">
                Odkryto {discoveredCount}/{totalCount} receptur specjalnych • Wykonane miksy: {mixCount}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setRecipeBookOpen(false)}
            aria-label="Zamknij Księgę Przepisów"
            className="iron-button flex h-8 w-8 items-center justify-center rounded-lg text-[#f4dfb0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex shrink-0 items-center gap-2 border-b border-[#6e5028] bg-[#21150d] px-5 py-2">
          <button
            type="button"
            onClick={() => setActiveTab('recipes')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors ${
              activeTab === 'recipes'
                ? 'bg-[#c9963a] text-[#1c1005] shadow'
                : 'bg-[#312015] text-[#dcc59d] hover:bg-[#422c1d]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Receptury Specjalne ({discoveredCount}/{totalCount})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors ${
              activeTab === 'rules'
                ? 'bg-[#c9963a] text-[#1c1005] shadow'
                : 'bg-[#312015] text-[#dcc59d] hover:bg-[#422c1d]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Zasady Żywiołów i Miksera
          </button>
        </div>

        {/* Parchment Scrollable Content */}
        <div className="world-parchment min-h-0 flex-1 overflow-y-auto p-4 text-[#2b1c0e]">
          {activeTab === 'recipes' ? (
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {SPECIAL_RECIPES.map((recipe) => {
                const isDiscovered = discoveredRecipes.has(recipe.id);
                return (
                  <div
                    key={recipe.id}
                    className={`rounded-xl border-2 px-3.5 py-2.5 shadow-sm transition-colors ${
                      isDiscovered
                        ? 'border-[#3d7d4c] bg-[#f7eed4]/95'
                        : 'border-[#9e7d4a]/75 bg-[#e6d3a7]/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-numeric flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            isDiscovered
                              ? 'bg-[#2a733c] text-white'
                              : 'bg-[#6e522d] text-[#f5e3be]'
                          }`}
                        >
                          {isDiscovered ? (
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          ) : (
                            recipe.number
                          )}
                        </span>

                        {isDiscovered ? (
                          <div className="leading-tight">
                            <div className="font-fantasy text-xs font-bold text-[#1f1207]">
                              {recipe.resultName}
                            </div>
                            <div className="font-numeric text-[10px] font-semibold text-[#236939]">
                              {recipe.resultSummary}
                            </div>
                          </div>
                        ) : (
                          <div className="leading-tight">
                            <div className="font-fantasy text-xs font-bold tracking-wider text-[#52391f]">
                              ??? + ??? = ???
                            </div>
                            <div className="text-[10px] text-[#705334]">
                              Nieodkryta receptura
                            </div>
                          </div>
                        )}
                      </div>

                      {!isDiscovered && (
                        <HelpCircle className="h-4 w-4 shrink-0 text-[#7d5e36]" />
                      )}
                    </div>

                    <div className="mt-2 border-t border-[#a88652]/45 pt-1.5 text-[11px]">
                      {isDiscovered ? (
                        <div className="font-medium text-[#3b2511]">
                          <span className="rounded bg-[#e6cfa1] px-1.5 py-0.5 font-semibold">
                            {recipe.ingredientA}
                          </span>{' '}
                          <span className="font-bold text-[#8a5d1c]">+</span>{' '}
                          <span className="rounded bg-[#e6cfa1] px-1.5 py-0.5 font-semibold">
                            {recipe.ingredientB}
                          </span>
                        </div>
                      ) : (
                        <p className="italic text-[#5e4326]">
                          Podpowiedź: {recipe.hint}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {/* Element Rules */}
              <div className="rounded-xl border-2 border-[#7b6238] bg-[#f7edd3]/92 p-3.5 shadow-sm">
                <div className="mb-2 flex items-center gap-2 border-b border-[#a88750]/50 pb-1.5">
                  <Moon className="h-4 w-4 text-[#2563eb]" />
                  <Flame className="h-4 w-4 text-[#ea580c]" />
                  <h3 className="font-fantasy text-xs font-bold uppercase">
                    Żywioły i Przekuwanie
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#33200f]">
                  <li>
                    <strong className="text-[#1d4ed8]">Księżycowe Srebro</strong> (Odłamek Srebra) kontruje{' '}
                    <strong>Wilkołaki</strong>.
                  </li>
                  <li>
                    <strong className="text-[#c2410c]">Słoneczny Ogień</strong> (Słoneczny Żar) niszczy{' '}
                    <strong>Draugry</strong>.
                  </li>
                  <li>
                    Włóż składnik żywiołowy do <strong>prawego slotu</strong>, aby zakląć broń lub tarczę (z{' '}
                    <span className="font-semibold">możliwością zaklęcia</span>).
                  </li>
                  <li>
                    <strong>Przeciwny żywioł:</strong> znosi obecne zaklęcie (powrót do neutralnego) i{' '}
                    <span className="font-bold text-[#b91c1c]">obcina o 25% bonusowe statystyki</span> nabite powyżej bazy!
                  </li>
                  <li>
                    <em>Ostrze Prawdziwego Lodu</em> i <em>Miecz Runicznego Króla</em> są{' '}
                    <strong>odporne na żywioły</strong>.
                  </li>
                </ul>
              </div>

              {/* 2-Stat Limit & Soft Cap */}
              <div className="rounded-xl border-2 border-[#7b6238] bg-[#f7edd3]/92 p-3.5 shadow-sm">
                <div className="mb-2 flex items-center gap-2 border-b border-[#a88750]/50 pb-1.5">
                  <Layers className="h-4 w-4 text-[#8c5a18]" />
                  <h3 className="font-fantasy text-xs font-bold uppercase">
                    Limit 2 Statystyk i Sufit (Soft Cap)
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#33200f]">
                  <li>
                    <strong>Lewy slot = Baza</strong> (zostaje), <strong>Prawy slot = Składnik</strong> (znika).
                  </li>
                  <li>
                    Baza przejmuje ok. <strong>42% statystyki składnika</strong>, ale przyrost słabnie im bliżej
                    maksymalnego limitu (<code>maxCap</code>).
                  </li>
                  <li>
                    Jeden przedmiot może mieć maks. <strong>2 różne dodatnie statystyki</strong> (główną + 1 dodatkową o
                    tym samym limicie co baza).
                  </li>
                  <li>
                    <span className="font-bold text-[#b45309]">Nadpisywanie:</span> dodanie 3. statystyki wypycha i zeruje
                    słabszą/dodatkową statystykę!
                  </li>
                </ul>
              </div>

              {/* Empty Vial */}
              <div className="rounded-xl border-2 border-[#7b6238] bg-[#f7edd3]/92 p-3.5 shadow-sm">
                <div className="mb-2 flex items-center gap-2 border-b border-[#a88750]/50 pb-1.5">
                  <FlaskConical className="h-4 w-4 text-[#0e7490]" />
                  <h3 className="font-fantasy text-xs font-bold uppercase">
                    Pusta Fiolka (Ekstrakcja Esencji)
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#33200f]">
                  <li>
                    Połącz <strong>Pustą Fiolkę</strong> (w lewym lub prawym slocie) z dowolnym przedmiotem ze
                    statystykami, aby uzyskać <strong>Esencję w Fiolce</strong>.
                  </li>
                  <li>
                    Fiolka wyciąga <strong>wyłącznie jedną, najwyższą statystykę</strong> — druga statystyka przepada
                    bezpowrotnie!
                  </li>
                  <li>
                    Limity Esencji: maks. <strong className="font-numeric">250 HP</strong> lub{' '}
                    <strong className="font-numeric">200 ATK / DEF / LCK</strong>.
                  </li>
                </ul>
              </div>

              {/* Cursed Weapons & Special Transfers */}
              <div className="rounded-xl border-2 border-[#7b6238] bg-[#f7edd3]/92 p-3.5 shadow-sm">
                <div className="mb-2 flex items-center gap-2 border-b border-[#a88750]/50 pb-1.5">
                  <ShieldAlert className="h-4 w-4 text-[#b91c1c]" />
                  <h3 className="font-fantasy text-xs font-bold uppercase">
                    Kary Startowe i Wyjątki
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#33200f]">
                  <li>
                    <strong>Ostrze Prawdziwego Lodu</strong> (<span className="font-numeric text-[#b91c1c]">-400 HP</span>)
                    oraz <strong>Miecz Runicznego Króla</strong> (<span className="font-numeric text-[#b91c1c]">-100 DEF</span>):
                    zmieszanie ich w lewym slocie z dowolnym ulepszaczem <strong>trwale usuwa karę startową</strong>.
                  </li>
                  <li>
                    <strong>Znak Łowcy</strong> wrzucony jako składnik w prawym slocie daje specjalny bazowy transfer{' '}
                    <strong className="font-numeric">+50 ATK</strong>.
                  </li>
                  <li className="flex items-start gap-1 text-[#7c2d12]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>Receptury specjalne mają zawsze pierwszeństwo przed zwykłym ulepszaniem.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer with discrete Dev unlock button */}
        <div className="flex shrink-0 items-center justify-between border-t border-[#6e5028] bg-[#21150d] px-5 py-2.5">
          <button
            type="button"
            onClick={discoverAllRecipes}
            disabled={discoveredCount === totalCount}
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              discoveredCount === totalCount
                ? 'cursor-default border-[#4a3a29] bg-[#1a130d] text-[#7a6854]'
                : 'border-[#7a5d2e] bg-[#312214] text-[#dec28c] hover:border-[#c99b43] hover:text-[#fff0c4]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {discoveredCount === totalCount
              ? 'Wszystkie receptury odkryte'
              : 'Odkryj wszystkie (Dev)'}
          </button>

          <button
            type="button"
            onClick={() => setRecipeBookOpen(false)}
            className="brass-button rounded-lg px-5 py-1.5 text-xs font-extrabold tracking-wider uppercase"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
}
