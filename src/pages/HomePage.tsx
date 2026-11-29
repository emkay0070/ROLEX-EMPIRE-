import React, { useEffect, useState } from 'react';
import { Play, BookOpen, Flame, Coins, TrendingUp, MapPin, Utensils } from 'lucide-react';
import { AppRoute } from '../components/SiteLayout';
import { AdBannerSlot } from '../components/AdBannerSlot';
import { hydrateSaveDataAsync, loadSaveData } from '../engine/SaveSystem';
import { getTierForLevel } from '../data/upgrades';
import { INGREDIENTS, ROLEX_RECIPES } from '../data/recipes';
import { SaveData } from '../types/game';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const DEFAULT_SSR_SAVE: SaveData = {
  cashUgx: 5000,
  totalLifetimeUgx: 0,
  xp: 0,
  level: 1,
  shiftCount: 0,
  ordersCompletedTotal: 0,
  satisfactionRating: 82,
  upgrades: {},
  employeeHired: false,
  bestShiftProfitUgx: 0,
  soundMuted: false,
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  // Use deterministic defaults during initial SSR + hydration, then sync localStorage / IndexedDB
  const [save, setSave] = useState<SaveData>(DEFAULT_SSR_SAVE);

  useEffect(() => {
    setSave(loadSaveData());
    let active = true;
    void hydrateSaveDataAsync().then((hydrated) => {
      if (active) setSave(hydrated);
    });
    return () => {
      active = false;
    };
  }, []);

  const tier = getTierForLevel(save.level);
  const hasPlayedBefore = save.shiftCount > 0 || save.ordersCompletedTotal > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Hero Title Screen Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold tracking-wide text-[#f59e0b]">
            Kampala 3D Street-Food Simulation · Version 1.0
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-[#f7f3eb] leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', textWrap: 'balance' }}
          >
            Build Kampala&apos;s Finest Rolex Empire
          </h1>
          <p className="text-base sm:text-lg text-[#cfc6ba] leading-relaxed max-w-2xl">
            Step behind a roadside charcoal <em>sigiri</em> along the Kampala&ndash;Jinja Highway at
            Kireka. Roll fresh dough, grill golden chapatis on a cast-iron <em>tava</em>, crack
            farm eggs with chopped Katungulu onions and Nyanya tomatoes, wrap each hot Rolex in
            kraft paper, and serve hungry street crowds before their patience runs out.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/play')}
              className="min-h-[48px] px-7 py-3 rounded-xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14110f] text-sm font-extrabold inline-flex items-center gap-2.5 cursor-pointer transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{hasPlayedBefore ? 'Continue Stall Career' : 'Play Rolex Empire'}</span>
            </button>

            <a
              href="/how-to-play"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/how-to-play');
              }}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-sm font-semibold text-[#f7f3eb] inline-flex items-center gap-2 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#fcdc04]" />
              <span>How to Play</span>
            </a>
          </div>
        </div>

        {/* Career Snapshot / Game Summary Card */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl bg-[#1d1915] border border-white/12 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-[#9c9286]">Active Stall Location</p>
                <p className="font-display text-lg font-bold text-[#f7f3eb] mt-0.5">
                  {tier.locationName}
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-bold text-[#fcdc04]">
                Level {save.level}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#25201b] border border-white/8">
                <p className="text-xs text-[#9c9286]">Stall Cash</p>
                <p className="font-mono-tabular text-lg font-bold text-[#fcdc04] mt-1">
                  {save.cashUgx.toLocaleString()} UGX
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#25201b] border border-white/8">
                <p className="text-xs text-[#9c9286]">Rolex Served</p>
                <p className="font-mono-tabular text-lg font-bold text-[#f7f3eb] mt-1">
                  {save.ordersCompletedTotal}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#25201b] border border-white/8">
                <p className="text-xs text-[#9c9286]">Shifts Worked</p>
                <p className="font-mono-tabular text-lg font-bold text-[#f7f3eb] mt-1">
                  {save.shiftCount}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#25201b] border border-white/8">
                <p className="text-xs text-[#9c9286]">Best Shift Profit</p>
                <p className="font-mono-tabular text-lg font-bold text-emerald-400 mt-1">
                  {save.bestShiftProfitUgx.toLocaleString()} UGX
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[#b8afa3] leading-relaxed">
                Saved locally via IndexedDB in desktop and mobile browsers.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/owner')}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-semibold text-[#fcdc04] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Owner&apos;s Ledger
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Gameplay Pillars */}
      <section className="mt-16 pt-12 border-t border-white/10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f7f3eb]">
          What Makes Rolex Empire Authentic
        </h2>
        <p className="text-sm text-[#b8afa3] mt-2 max-w-2xl">
          Inspired by Uganda&apos;s iconic street-food culture, every 60-second shift tests your
          timing on the pan, recipe accuracy, and UGX reinvestment decisions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 rounded-2xl bg-[#1a1613] border border-white/10 space-y-2.5">
            <Flame className="w-5 h-5 text-[#f59e0b]" />
            <h3 className="font-display text-lg font-bold text-[#f7f3eb]">
              01. Skill-Based Tava Cooking
            </h3>
            <p className="text-sm text-[#bfb5a8] leading-relaxed">
              Watch your street chef roll dough on the wooden prep board, blister a fresh chapati on
              the cast-iron pan, crack 1 to 3 eggs into the metal mixing cup, chop red onions,
              tomatoes, cabbage, beef, or avocado, and wrap the Rolex tightly at peak golden heat.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1a1613] border border-white/10 space-y-2.5">
            <Coins className="w-5 h-5 text-[#fcdc04]" />
            <h3 className="font-display text-lg font-bold text-[#f7f3eb]">
              02. 60-Second Kampala Rush Shifts
            </h3>
            <p className="text-sm text-[#bfb5a8] leading-relaxed">
              Serve boda-boda riders, students, market traders, office workers, and food critics
              during busy 60-second rushes. Fast, accurate service earns generous UGX tips and keeps
              your stall satisfaction rating high.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1a1613] border border-white/10 space-y-2.5">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h3 className="font-display text-lg font-bold text-[#f7f3eb]">
              03. Grow From Kireka to Flagship Bistro
            </h3>
            <p className="text-sm text-[#bfb5a8] leading-relaxed">
              Reinvest your Ugandan Shillings into heavy cast-iron tavas, dual-ring gas burners,
              Nakasero produce &amp; spice racks, expanded canopies, and Assistant Chef Juma as you
              advance from Kireka along Jinja Road through Wandegeya, Ntinda, and Nakasero.
            </p>
          </div>
        </div>
      </section>

      {/* Non-intrusive AdSense Zone (separated from gameplay and primary buttons) */}
      <AdBannerSlot slotId={import.meta.env.VITE_ADSENSE_HOME_SLOT as string | undefined} />

      {/* Authentic Kireka Street Setting + Menu Highlights */}
      <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#1a1613] border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-[#f59e0b]">
            <MapPin className="w-4 h-4" />
            <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
              Set in Kireka Along Jinja Road
            </h2>
          </div>
          <p className="text-sm text-[#c7bdb1] leading-relaxed">
            Your starting stall faces the busy Kampala&ndash;Jinja Highway corridor in Kireka, Kira
            Municipality. Surrounded by concrete drainage channels, interlocking paver walkways, a
            nearby boda-boda and matatu taxi stage, market produce stalls, Uganda Railways track
            reserve, and neighboring dukas, the 3D scene captures everyday Ugandan street commerce.
          </p>
          <p className="text-sm text-[#bfb5a8] leading-relaxed">
            Every shift logs your revenue, tips, ingredient costs (500 UGX per served order), and
            customer mix locally so you can inspect profit trends in the built-in Owner&apos;s
            Ledger.
          </p>
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#1a1613] border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-[#fcdc04]">
            <Utensils className="w-4 h-4" />
            <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
              Six Authentic Kampala Rolex Recipes
            </h2>
          </div>
          <p className="text-sm text-[#c7bdb1] leading-relaxed">
            Unlock progressively richer street recipes as you level up from a roadside stall to a
            Kampala bistro:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#cfc6ba]">
            {ROLEX_RECIPES.map((recipe) => (
              <li
                key={recipe.id}
                className="px-3 py-2 rounded-lg bg-[#221d18] border border-white/8 flex items-center justify-between gap-2"
              >
                <span className="font-semibold text-[#f7f3eb] truncate">{recipe.name}</span>
                <span className="font-mono-tabular text-[#fcdc04] shrink-0">
                  {recipe.basePriceUgx.toLocaleString()} UGX
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#9c9286]">
            Ingredients include {Object.values(INGREDIENTS).map((i) => `${i.name} (${i.lugandaHint})`).join(', ')}.
          </p>
        </div>
      </section>

      {/* Cultural Context Section for Visitors & Search Engines */}
      <section className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#1a1613] border border-white/10 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
          What is a Ugandan Rolex?
        </h2>
        <p className="text-sm text-[#c7bdb1] leading-relaxed">
          In Uganda, a &ldquo;Rolex&rdquo; has nothing to do with wristwatches &mdash; the name comes
          from <strong>&ldquo;rolled eggs.&rdquo;</strong> Street chefs fry a savoury vegetable
          omelette with red onions (<em>katungulu</em>), tomatoes (<em>nyanya</em>), and shredded
          cabbage (<em>emboga</em>), bond it onto a hot pan-grilled chapati, and roll it tightly in
          brown kraft paper for an affordable, filling meal enjoyed morning, noon, and night across
          Kampala.
        </p>
      </section>
    </div>
  );
};
