import { THEMES } from '../data/themes';
import { Link } from '../lib/router';
import { Md, PageHead, Section } from '../components/ui';

export const Program = () => (
  <>
    <PageHead title="Kent programı">On konu, her biri için bir soru ve 90 günlük çalışma önerisi. Delegeler programı madde madde oylayana kadar bunlar tartışma başlığıdır.</PageHead>
    <Section>
      <div className="border-t border-line">
        {THEMES.map((t, i) => (
          <details key={t.title} id={`konu-${i + 1}`} className="group border-b border-line">
            <summary className="grid list-none gap-1 py-6 pr-10 hover:bg-mist md:grid-cols-[20rem_1fr] md:gap-8 relative">
              <h2 className="!text-xl">{t.title}</h2><p>{t.question}</p>
              <span aria-hidden className="absolute right-3 top-5 font-display text-3xl font-light leading-none text-teal"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
            </summary>
            <div className="grid gap-7 pb-9 pt-2 md:grid-cols-3">
              {[['İlk 30 gün: veri toplama', t.d30], ['31–60. gün: kurumla görüşme', t.d60], ['90. gün: açıklanacak gösterge', t.d90]].map(([h, x]) => <div key={h} className="border-t-2 border-teal pt-3"><h3 className="!text-lg">{h}</h3><p className="mt-1.5">{x}</p></div>)}
              <p className="md:col-span-3"><strong className="text-ink">Kaynak ihtiyacı ve sınır:</strong> {t.limit}</p>
            </div>
          </details>
        ))}
      </div>
    </Section>
    <Section tint title="Bir öneri nasıl karara dönüşür?">
      <ol className="grid gap-x-12 gap-y-7 md:grid-cols-2">
        {[['Dosya açılır', 'Her başvuru bir kod alır. Doğrulanan olgu, iddia ve bilinmeyen ayrı yazılır. Destekçi sayısı kanıt yerine geçmez.', 40], ['Puanlanır', 'Aciliyet, etkilenen kesim, eşitsizlik ve uygulanabilirlik gerekçeli olarak 0–3 arası puanlanır.', 41], ['Görüşe açılır', 'Taslak en az 21 gün görüşe açık kalır. Kabul ve ret gerekçeleri yazılır.', 39], ['İzlenir', 'Her kararın bir raportörü olur. 90 günde bir biten iş, gecikme nedeni ve sonraki adım yayımlanır.', 42]].map(([t, d, n], i) => <li key={t as string} className="grid grid-cols-[2.5rem_1fr]"><span className="num text-2xl text-teal">{i + 1}</span><div><h3>{t}</h3><p className="mt-1">{d} (<Md n={n as number} />)</p></div></li>)}
      </ol>
    </Section>
    <Section title="Altı komisyon" intro={<p>İmar ve konut, afet güvenliği, ulaşım, sosyal hizmetler, çevre, yerel mali saydamlık. Her komisyonda kurayla belirlenen dokuz delege çalışır. Uzmanlar ve etkilenen kişiler oy hakkı olmadan dinlenir (<Md n={38} />).</p>}>
      <p className="note max-w-3xl">“Kent Anayasası”, delegelerin kabul edeceği bu programın adıdır (<Md n={37} />). Kongrenin kendi işleyiş kuralları ise <Link to="/kurucu-metin" className="link">kurucu metinde</Link> yer alır.</p>
    </Section>
  </>
);
