import React from 'react';
import { Play } from 'lucide-react';
import { AppRoute } from '../components/SiteLayout';
import { AdBannerSlot } from '../components/AdBannerSlot';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <header className="space-y-3 border-b border-white/10 pb-8">
        <p className="text-xs font-semibold text-[#f59e0b]">About the Project</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#f7f3eb]">
          Celebrating Uganda&apos;s Roadside Culinary Craft
        </h1>
        <p className="text-base text-[#c7bdb1] leading-relaxed">
          Rolex Empire is an original 3D browser business simulation rooted in the street-food
          traditions of Kampala and Kireka, Uganda.
        </p>
      </header>

      <section className="space-y-4 text-sm sm:text-base text-[#cfc6ba] leading-relaxed">
        <h2 className="font-display text-2xl font-bold text-[#f7f3eb]">
          Original Concept &amp; Why Kampala Street Food
        </h2>
        <p>
          Walk along any busy Ugandan roadside stage &mdash; from Kireka along Jinja Road to
          Wandegeya, Ntinda, and Nakasero &mdash; and you hear the steady clatter of a metal spatula
          on a seasoned cast-iron <em>tava</em> pan heated over glowing charcoal inside a{' '}
          <em>sigiri</em>. The Ugandan Rolex (&ldquo;rolled eggs&rdquo;) is an everyday staple:
          affordable, customizable, and cooked fresh to order right in front of commuters, students,
          and boda-boda riders.
        </p>
        <p>
          Most restaurant and cooking games default to burgers, pizza, or generic cafes. Rolex
          Empire was designed to put an East African roadside kitchen center stage, turning real
          steps &mdash; rolling wheat dough, blistering chapati, cracking eggs into a stainless
          mixing cup (<em>kikopo</em>), chopping red onions (<em>katungulu</em>), tomatoes (
          <em>nyanya</em>), cabbage (<em>emboga</em>), green pepper (<em>pilipili</em>), spiced beef
          (<em>enyama</em>), or avocado (<em>ovakedo</em>), and wrapping the hot meal in brown kraft
          paper &mdash; into interactive 3D gameplay.
        </p>
      </section>

      <section className="space-y-4 text-sm sm:text-base text-[#cfc6ba] leading-relaxed">
        <h2 className="font-display text-2xl font-bold text-[#f7f3eb]">
          The Kireka&ndash;Jinja Road 3D Environment
        </h2>
        <p>
          Version 1.0 places your starting business along a recognizable Ugandan commercial corridor
          inspired by Kireka Main Market and the Kampala&ndash;Jinja Highway frontage in Kira
          Municipality, Wakiso District. Around the central iron-sheet (<em>mabati</em>) stall,
          you can spot interlocking concrete sidewalk pavers, a roadside storm drain with crossover
          slabs, a yellow Mobile Money kiosk, a nearby boda-boda and matatu taxi stage, market
          produce stalls, the Uganda Railways meter-gauge corridor, UMEME utility poles, and Kireka
          Hill in the distance.
        </p>
      </section>

      <AdBannerSlot slotId={import.meta.env.VITE_ADSENSE_ABOUT_SLOT as string | undefined} />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#1a1613] border border-white/10 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-[#f7f3eb]">
            Built for Instant Browser Play (Version 1.0)
          </h2>
          <p className="text-sm text-[#bfb5a8] leading-relaxed">
            Rolex Empire runs directly inside modern desktop and mobile browsers using Three.js
            WebGL rendering, procedural canvas textures, and Web Audio sound synthesis &mdash; no
            installer or login account required. Shift history, order logs, and equipment purchases
            save locally on your device via IndexedDB and localStorage, with an Owner&apos;s Ledger
            view for reviewing profit margins and CSV exports.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#1a1613] border border-white/10 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-[#f7f3eb]">
            Planned Future Directions
          </h2>
          <p className="text-sm text-[#bfb5a8] leading-relaxed">
            Beyond Version 1.0, development plans focus on replacing remaining procedural props with
            custom detailed 3D models, building out distinct playable street scenes for higher-tier
            neighborhoods (Wandegeya, Ntinda, Nakasero, and Acacia Avenue), and exploring optional
            cloud save synchronization if requested by players.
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
          <span>Play Version 1.0</span>
        </button>
      </div>
    </article>
  );
};
