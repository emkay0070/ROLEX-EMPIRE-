import React from 'react';
import { Play } from 'lucide-react';
import { AppRoute } from '../components/SiteLayout';
import { AdBannerSlot } from '../components/AdBannerSlot';
import { INGREDIENTS, ROLEX_RECIPES } from '../data/recipes';
import { PROGRESSION_TIERS, UPGRADES } from '../data/upgrades';

interface HowToPlayPageProps {
  onNavigate: (route: AppRoute) => void;
}

const CUSTOMER_TYPES = [
  {
    name: 'Market Trader',
    patience: '33s base patience',
    tip: '1.10x tip multiplier',
    notes: 'Most patient regular along the market lane; great for steady cash flow.',
  },
  {
    name: 'Boda Rider',
    patience: '28s base patience',
    tip: '1.15x tip multiplier',
    notes: 'Arrives in reflective vest & helmet straight from the Kireka boda stage.',
  },
  {
    name: 'Office Worker',
    patience: '26s base patience',
    tip: '1.35x tip multiplier',
    notes: 'Pays strong tips when served accurately before patience turns critical.',
  },
  {
    name: 'Food Critic',
    patience: '25s base patience',
    tip: '1.60x tip multiplier',
    notes: 'Highest tip bonus in Kampala when you hit Perfect cooking windows.',
  },
  {
    name: 'Student',
    patience: '24s base patience',
    tip: '0.95x tip multiplier',
    notes: 'Fast-moving rush customer who values quick chapati turnaround.',
  },
];

export const HowToPlayPage: React.FC<HowToPlayPageProps> = ({ onNavigate }) => {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <header className="space-y-3 border-b border-white/10 pb-8">
        <p className="text-xs font-semibold text-[#f59e0b]">Complete Player Guide</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#f7f3eb]">
          How to Play Rolex Empire
        </h1>
        <p className="text-base text-[#c7bdb1] leading-relaxed">
          Master the four-step Ugandan Rolex workflow during fast 60-second Kampala shifts, match
          each customer&apos;s exact egg and vegetable order, and reinvest your UGX profits into
          better stall equipment and staff.
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#f7f3eb]">
          The 4-Step Cooking Workflow
        </h2>
        <div className="space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1613] border border-white/10">
            <h3 className="font-display text-base font-bold text-[#fcdc04]">
              01. Roll Dough &amp; Grill the Chapati
            </h3>
            <p className="text-sm text-[#c7bdb1] mt-1.5 leading-relaxed">
              Click <strong>1. Grill Chapati on Tava</strong> (or tap the 3D prep board / tava pan).
              Your vendor rolls fresh dough on the wooden board and places it on the hot cast-iron
              tava. Watch the progress bar climb and click <strong>Lift Golden Chapati</strong> (or
              press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Space</kbd>) while
              inside the green sweet spot (58%&ndash;86% by default, widened by Heavy Cast-Iron Tava
              upgrades). Pulling below 42% leaves dough undercooked; letting it pass 93% chars the
              edges.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#1a1613] border border-white/10">
            <h3 className="font-display text-base font-bold text-[#fcdc04]">
              02. Crack Eggs &amp; Chop Fresh Fillings
            </h3>
            <p className="text-sm text-[#c7bdb1] mt-1.5 leading-relaxed">
              Check the active customer&apos;s order ticket at the top-left. Crack the exact number
              of eggs requested (1 to 3) into the stainless steel mixing cup, toggle every requested
              filling so your vendor chops it on the board, and click{' '}
              <strong>Pour onto Hot Tava</strong>. Each served order deducts 500 UGX in ingredient
              costs (when cash is available).
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#1a1613] border border-white/10">
            <h3 className="font-display text-base font-bold text-[#fcdc04]">
              03. Fry the Omelette &amp; Combine
            </h3>
            <p className="text-sm text-[#c7bdb1] mt-1.5 leading-relaxed">
              Watch your seasoned omelette sizzle on the tava with chopped toppings. Press{' '}
              <strong>Combine Chapati &amp; Omelette</strong> (or{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Space</kbd>) inside the
              green sweet spot (62%&ndash;88%) to bond the chapati onto the cooked egg without
              overcooking.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#1a1613] border border-white/10">
            <h3 className="font-display text-base font-bold text-[#fcdc04]">
              04. Wrap in Kraft Paper &amp; Serve
            </h3>
            <p className="text-sm text-[#c7bdb1] mt-1.5 leading-relaxed">
              Tap <strong>Roll Rolex Tight!</strong> (or{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Space</kbd>) three times to
              roll the Rolex snugly in brown kraft paper. Then click the matching customer&apos;s
              order ticket, press Spacebar, or tap the customer directly in the 3D street scene to
              collect your UGX sale, tip, and XP.
            </p>
          </div>
        </div>
      </section>

      <AdBannerSlot slotId={import.meta.env.VITE_ADSENSE_GUIDE_SLOT as string | undefined} />

      {/* Menu & Pricing Table */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#f7f3eb]">
          Kampala Menu &amp; Base UGX Prices
        </h2>
        <p className="text-sm text-[#b8afa3]">
          Perfect cooking + 100% ingredient &amp; egg accuracy earns a <strong>1.15x</strong>{' '}
          quality payout and higher tips. Wrong egg counts or missing fillings drop quality to{' '}
          <strong>Poor</strong> (0.70x price, 0 tip).
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#1a1613]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#221d18] text-[#fcdc04] border-b border-white/10">
              <tr>
                <th className="py-3 px-4 font-display">Recipe</th>
                <th className="py-3 px-4 font-display">Eggs</th>
                <th className="py-3 px-4 font-display">Ingredients</th>
                <th className="py-3 px-4 font-display">Unlock</th>
                <th className="py-3 px-4 font-display text-right">Base Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 text-[#cfc6ba]">
              {ROLEX_RECIPES.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 px-4 font-semibold text-[#f7f3eb]">{r.name}</td>
                  <td className="py-3 px-4 font-mono-tabular">{r.eggCount}</td>
                  <td className="py-3 px-4">
                    {r.ingredients.map((id) => INGREDIENTS[id].name).join(', ')}
                  </td>
                  <td className="py-3 px-4 font-mono-tabular">Lvl {r.unlockLevel}</td>
                  <td className="py-3 px-4 font-mono-tabular font-semibold text-[#fcdc04] text-right">
                    {r.basePriceUgx.toLocaleString()} UGX
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Customer Types */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#f7f3eb]">
          Street Customers &amp; Tip Multipliers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CUSTOMER_TYPES.map((cust) => (
            <div
              key={cust.name}
              className="p-4 rounded-xl bg-[#1a1613] border border-white/10 space-y-1.5"
            >
              <h3 className="font-display text-base font-bold text-[#f7f3eb]">{cust.name}</h3>
              <p className="text-xs font-mono-tabular text-[#fcdc04]">
                {cust.patience} · {cust.tip}
              </p>
              <p className="text-xs text-[#bfb5a8] leading-relaxed">{cust.notes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Controls & Upgrades */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#1a1613] border border-white/10 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-[#f7f3eb]">Controls &amp; Camera</h2>
          <ul className="text-sm text-[#c7bdb1] space-y-2">
            <li>
              <strong>Auto Camera + Presets:</strong> Toggle <em>Auto</em> in the cooking dock to
              follow dough rolling, veggie chopping, egg cracking, and tava grilling up close, or
              switch manually between <em>Stall</em>, <em>Tava Pan</em>, <em>Chapati</em>, and{' '}
              <em>Counter</em>.
            </li>
            <li>
              <strong>Mouse / Touch Orbit:</strong> Drag anywhere on the 3D scene to orbit around the
              Kireka stall or pinch/scroll to zoom (manual dragging pauses Auto Camera until
              re-enabled).
            </li>
            <li>
              <strong>Spacebar:</strong> Advances active timed steps (Lift Chapati, Combine
              Omelette, Roll Rolex, or Serve active order).
            </li>
            <li>
              <strong>H &amp; Esc Keys:</strong> Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">H</kbd> to
              collapse/expand the cooking dock, and <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Esc</kbd> to
              pause or resume a shift.
            </li>
          </ul>
        </div>

        <div className="p-5 rounded-xl bg-[#1a1613] border border-white/10 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-[#f7f3eb]">
            Stall Upgrades &amp; Career Growth
          </h2>
          <ul className="text-sm text-[#c7bdb1] space-y-2">
            {UPGRADES.map((u) => (
              <li key={u.id}>
                <strong>{u.name}</strong> ({u.costUgx.toLocaleString()} UGX, Lvl {u.requiredLevel}+):{' '}
                {u.effectLabel}.
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#9c9286] pt-1">
            Career progression spans {PROGRESSION_TIERS.length} levels from{' '}
            {PROGRESSION_TIERS[0].locationName} up to {PROGRESSION_TIERS[PROGRESSION_TIERS.length - 1].locationName}.
          </p>
        </div>
      </section>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => onNavigate('/play')}
          className="min-h-[48px] px-7 py-3 rounded-xl bg-[#f59e0b] hover:bg-[#fbbf24] text-[#14110f] text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start Playing Now</span>
        </button>
      </div>
    </article>
  );
};
