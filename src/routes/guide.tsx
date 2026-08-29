import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { BitFigure } from "@/components/parts/BitFigure";
import { RatchetFigure } from "@/components/parts/RatchetFigure";

export const Route = createFileRoute("/guide")({ component: GuidePage });

function GuidePage() {
  return (
    <AppShell>
      <h1 className="text-2xl font-medium tracking-tight">改裝教學</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        戰鬥陀螺 X 一顆陀由三件組成。改裝就係留上蓋、換固鎖同軸心。
      </p>

      <ol className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { n: "01", t: "上蓋 Blade", d: "接觸對手嘅金屬件。決定攻擊形狀同重量，通常唔換。" },
          { n: "02", t: "固鎖 Ratchet", d: "中間齒輪。前面數字係突齒（抗爆），後面係高度。" },
          { n: "03", t: "軸心 Bit", d: "貼地喺粒。決定走位：平底攻擊、圓球持久、尖針防禦。" },
        ].map((s) => (
          <li key={s.n} className="rounded-2xl bg-card p-4 shadow-border">
            <p className="font-display text-xs text-accent">{s.n}</p>
            <h2 className="mt-1 font-medium">{s.t}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
          </li>
        ))}
      </ol>

      <section className="mt-10">
        <h2 className="text-lg font-medium">點樣睇固鎖編號</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          例如 <span className="font-display text-fg">9-60</span>：9 係突齒數量，60 係高度（約 6.0mm）。
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <article className="rounded-2xl bg-card p-4 shadow-border">
            <div className="flex justify-center">
              <RatchetFigure ratchetId="1-60" size={120} />
              <RatchetFigure ratchetId="9-60" size={120} />
            </div>
            <p className="mt-2 text-sm text-muted">
              突齒愈少愈易爆、但有時攻擊更狠。9 突幾乎唔爆，1 突係賽場萬能件。
            </p>
          </article>
          <article className="rounded-2xl bg-card p-4 shadow-border">
            <p className="text-sm font-medium">高度點搞</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>50／55 — 超矮，攻擊低位衝擊</li>
              <li>60 — 而家環境主流</li>
              <li>70 — 偏高，均衡／部分持久</li>
              <li>80／85 — 太高，容易被掀，多數要換走</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-medium">軸心底形認呢幾款就夠</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["R", "衝刺 · 攻擊王"],
            ["LR", "低衝刺 · 更矮更狠"],
            ["H", "六角 · 持久公式"],
            ["FB", "自由波 · 超低摩擦"],
            ["E", "升降 · 左迴本命"],
            ["K", "踢踴 · 彈射爆氣"],
            ["B", "圓球 · 入門持久"],
            ["N", "尖針 · 定點防禦"],
          ].map(([id, label]) => (
            <div key={id} className="rounded-2xl bg-card p-3 text-center shadow-border">
              <BitFigure bitId={id} size={100} />
              <p className="mt-1 text-xs text-muted">{label}</p>
            </div>
          ))}
        </div>
        <Link to="/parts" search={{ kind: "bits", q: "" }} className="mt-4 inline-block text-sm text-accent">
          睇晒全部軸心圖 →
        </Link>
      </section>

      <section className="mt-10 rounded-2xl bg-card p-5 shadow-border">
        <h2 className="text-lg font-medium">2026 最快改法</h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
          <li>
            <span className="text-fg">攻擊上蓋</span>（鳳凰、鯛鯊、蒼龍）→ 固鎖 1-60／7-60／9-60 + 軸心 R 或 LR。
          </li>
          <li>
            <span className="text-fg">持久上蓋</span>（魔導神杖、時鐘、銀狼）→ 固鎖 1-60／3-60 + 軸心 H 或 FB。中心發射，唔好上軌。
          </li>
          <li>
            <span className="text-fg">左迴旋</span>（蒼穹／隕星龍騎士）→ 固鎖 9-60／7-70 + 軸心 E 或 L。
          </li>
          <li>
            <span className="text-fg">原裝 80 高度</span>幾乎一定要換。太高，一撞就掀。
          </li>
        </ol>
        <p className="mt-4 text-xs text-subtle">
          改裝只能用官方 X 系列零件，唔好鋅、黏或者改形，正式賽會被判不合規。資料整理自 2026 台灣／亞洲賽場紀錄，唔係官方唯一正解。
        </p>
      </section>
    </AppShell>
  );
}
