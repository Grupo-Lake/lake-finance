"use client";

// ──────────────── Shared primitives ────────────────

function BarPlaceholder({ width = "100%" }: { width?: string }) {
  return (
    <div
      className="h-2 rounded-[3px]"
      style={{ background: "var(--bar-bg)", width }}
    />
  );
}

function NavItem({ label, active }: { label: string; active?: boolean }) {
  return (
    <div
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer"
      style={{
        background: active ? "var(--brand-light)" : "transparent",
      }}
    >
      <div
        className="w-[18px] h-[18px] rounded-[5px] shrink-0"
        style={{ background: active ? "var(--brand)" : "rgba(12,21,18,.16)" }}
      />
      <span
        className="text-[13.5px]"
        style={{
          fontWeight: active ? 600 : 400,
          color: active ? "var(--brand)" : "var(--text-body)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function TabItem({ label, active, fab }: { label: string; active?: boolean; fab?: boolean }) {
  if (fab) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div
          className="w-10 h-10 rounded-full -mt-3 flex items-center justify-center text-lg font-bold"
          style={{ background: "var(--accent)", color: "#fff" }}
        >
          ✦
        </div>
        <span className="text-[9px] -mt-0.5" style={{ color: "var(--text-faint)" }}>
          {label}
        </span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-[18px] h-[18px] rounded-[5px]"
        style={{ background: active ? "var(--brand)" : "rgba(12,21,18,.16)" }}
      />
      <span
        className="text-[9px]"
        style={{
          color: active ? "var(--brand)" : "var(--text-faint)",
          fontWeight: active ? 600 : 400,
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ──────────────── Mobile Home ────────────────

function MobileHome() {
  return (
    <div className="flex flex-col min-h-screen md:hidden" style={{ background: "var(--bg-app)" }}>
      {/* Content */}
      <div className="flex-1 px-5 pt-5 pb-0 flex flex-col gap-4 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase" style={{ letterSpacing: "0.12em", color: "var(--text-muted)" }}>
              Bom dia
            </p>
            <div className="font-display text-[24px] font-medium mt-0.5" style={{ color: "var(--text-strong)" }}>
              Ana
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="relative w-[46px] h-[46px]">
              <svg width="46" height="46" viewBox="0 0 46 46" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="23" cy="23" r="19" fill="none" stroke="rgba(12,21,18,.1)" strokeWidth="5" />
                <circle cx="23" cy="23" r="19" fill="none" stroke="var(--brand)" strokeWidth="5" strokeLinecap="round" strokeDasharray="119" strokeDashoffset="21" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[14px] font-semibold" style={{ color: "var(--brand)" }}>
                82
              </div>
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-[13px]"
              style={{ background: "var(--brand-light)", color: "var(--brand)" }}
            >
              AS
            </div>
          </div>
        </div>

        {/* Balance card */}
        <div
          className="rounded-[18px] p-[17px_18px] relative overflow-hidden"
          style={{ background: "var(--grad-dusk)" }}
        >
          <svg className="absolute right-[-22px] top-[-22px] pointer-events-none" width="120" height="120" viewBox="0 0 120 120" style={{ opacity: 0.16 }}>
            <circle cx="60" cy="60" r="26" fill="none" stroke="#fff" strokeWidth="2" />
            <circle cx="60" cy="60" r="42" fill="none" stroke="#fff" strokeWidth="2" />
          </svg>
          <p className="font-mono text-[9.5px] uppercase" style={{ letterSpacing: "0.12em", color: "rgba(237,241,236,.7)" }}>
            Saldo consolidado
          </p>
          <div className="font-mono text-[27px] font-medium mt-1 text-white" style={{ letterSpacing: "-0.01em" }}>
            R$ 12.480<span style={{ opacity: 0.6 }}>,30</span>
          </div>
          <div className="flex justify-between items-center mt-2.5">
            <span className="font-mono text-[11px]" style={{ color: "#9fe6ce" }}>▲ R$ 2.140 este mês</span>
            <span className="font-mono text-[10px]" style={{ color: "rgba(237,241,236,.6)" }}>1 conta</span>
          </div>
        </div>

        {/* AI alert */}
        <div
          className="rounded-[15px] p-[13px_14px] flex gap-3 items-start"
          style={{ background: "var(--accent-light)", border: "1px solid var(--coral-200)" }}
        >
          <div
            className="w-7 h-7 rounded-[9px] shrink-0 flex items-center justify-center font-mono font-bold text-sm"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            ✦
          </div>
          <div className="flex-1">
            <div className="text-[12.5px] font-semibold" style={{ color: "var(--coral-700)" }}>
              Atenção ao dia 25
            </div>
            <div className="text-[11px] mt-0.5 leading-relaxed" style={{ color: "var(--text-body)" }}>
              Seu saldo pode ficar negativo. Toque para ver o plano do copiloto.
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-2">
          {["Copiloto", "Metas", "Categorias", "Relatórios"].map((label) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <div
                className="w-[42px] h-[42px] rounded-[13px] flex items-center justify-center"
                style={{ background: "var(--surface-chip)" }}
              >
                <div className="w-[18px] h-[18px] rounded-[5px] opacity-70" style={{ background: "var(--brand)" }} />
              </div>
              <span className="text-[9.5px]" style={{ color: "var(--text-muted)" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div>
          <div className="flex justify-between items-baseline mb-2">
            <span className="font-display text-[17px]" style={{ color: "var(--text-strong)" }}>Atividade recente</span>
            <span className="text-[11.5px] font-semibold" style={{ color: "var(--brand)" }}>Ver tudo</span>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { name: "Posto Shell", category: "Transporte · hoje", amount: "− R$ 187,40", positive: false },
              { name: "Salário · Acme", category: "Renda · hoje", amount: "+ R$ 6.500,00", positive: true },
            ].map(({ name, category, amount, positive }) => (
              <div key={name} className="flex items-center gap-3">
                <div
                  className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center shrink-0"
                  style={{ background: "var(--surface-chip)" }}
                >
                  <div className="w-[15px] h-[15px] rounded-[4px] opacity-60" style={{ background: "var(--brand)" }} />
                </div>
                <div className="flex-1">
                  <div className="text-[12.5px] font-medium" style={{ color: "var(--text-strong)" }}>{name}</div>
                  <div className="text-[10px]" style={{ color: "var(--text-faint)" }}>{category}</div>
                </div>
                <div className="font-mono text-[12px]" style={{ color: positive ? "var(--brand)" : "var(--text-strong)" }}>
                  {amount}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="min-h-2" />
      </div>

      {/* Tab bar */}
      <div
        className="flex justify-around items-center px-3.5 py-2.5 shrink-0"
        style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--bg-app)" }}
      >
        <TabItem label="Início" active />
        <TabItem label="Atividade" />
        <TabItem label="Copiloto" fab />
        <TabItem label="Metas" />
        <TabItem label="Perfil" />
      </div>
    </div>
  );
}

// ──────────────── Desktop Home ────────────────

function DesktopHome() {
  const navItems = ["Início", "Atividade", "Copiloto", "Metas", "Categorias", "Relatórios"];

  return (
    <div className="hidden md:flex min-h-screen" style={{ background: "var(--bg-app)" }}>
      {/* Sidebar */}
      <div
        className="w-[236px] shrink-0 flex flex-col px-[18px] py-6"
        style={{ borderRight: "1px solid var(--border-default)", background: "var(--surface-card)" }}
      >
        <div className="flex items-center gap-2.5 px-2 pb-5">
          <svg width="28" height="28" viewBox="0 0 28 28">
            <circle cx="14" cy="14" r="6" fill="none" stroke="var(--brand)" strokeWidth="2" />
            <circle cx="14" cy="14" r="11" fill="none" stroke="var(--brand)" strokeWidth="1.4" opacity=".5" />
          </svg>
          <span className="font-display text-[19px] font-semibold" style={{ color: "var(--text-strong)" }}>Lake</span>
        </div>

        <div className="flex flex-col gap-0.5">
          {navItems.map((label, i) => (
            <NavItem key={label} label={label} active={i === 0} />
          ))}
        </div>

        {/* Upgrade card */}
        <div
          className="mt-auto rounded-[14px] p-[15px] text-[#edf1ec]"
          style={{ background: "var(--grad-onboarding)" }}
        >
          <p className="font-mono text-[9.5px] uppercase" style={{ letterSpacing: "0.12em", color: "#9fe6ce" }}>
            Plano Free
          </p>
          <p className="text-[13px] leading-relaxed mt-1.5">
            Libere o copiloto sem limites no Pro.
          </p>
          <div
            className="h-[34px] rounded-[9px] flex items-center justify-center text-[12.5px] font-semibold mt-3 cursor-pointer hover:opacity-90 transition-opacity"
            style={{ background: "var(--coral-500)", color: "#fff" }}
          >
            Conhecer o Pro
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col" style={{ background: "var(--bg-app)" }}>
        {/* Topbar */}
        <div
          className="h-[66px] flex items-center justify-between px-7 shrink-0"
          style={{ borderBottom: "1px solid var(--border-default)" }}
        >
          <div>
            <p className="font-mono text-[10px] uppercase" style={{ letterSpacing: "0.12em", color: "var(--text-muted)" }}>
              Bom dia
            </p>
            <div className="font-display text-[21px] font-medium mt-0.5" style={{ color: "var(--text-strong)" }}>
              Ana Silva
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div
              className="w-60 h-[38px] rounded-[10px] flex items-center gap-2.5 px-3.5 text-[13px]"
              style={{ border: "1px solid var(--border-default)", background: "var(--surface-card)", color: "var(--text-faint)" }}
            >
              <div className="w-[15px] h-[15px] rounded-full shrink-0" style={{ border: "1.6px solid var(--text-faint)" }} />
              Busque uma transação…
            </div>
            <div className="relative w-11 h-11">
              <svg width="44" height="44" viewBox="0 0 44 44" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(12,21,18,.1)" strokeWidth="5" />
                <circle cx="22" cy="22" r="18" fill="none" stroke="var(--brand)" strokeWidth="5" strokeLinecap="round" strokeDasharray="113" strokeDashoffset="20" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[13px] font-semibold" style={{ color: "var(--brand)" }}>
                82
              </div>
            </div>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-[13px]"
              style={{ background: "var(--brand-light)", color: "var(--brand)" }}
            >
              AS
            </div>
          </div>
        </div>

        {/* Content grid */}
        <div className="flex-1 p-7 grid grid-cols-[1.55fr_1fr] gap-5 items-start overflow-y-auto">
          {/* Left column */}
          <div className="flex flex-col gap-[18px]">
            {/* KPI row */}
            <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-3.5">
              <div
                className="rounded-[18px] p-[18px] relative overflow-hidden text-white"
                style={{ background: "var(--grad-dusk)" }}
              >
                <svg className="absolute right-[-24px] top-[-24px] pointer-events-none" width="120" height="120" viewBox="0 0 120 120" style={{ opacity: 0.16 }}>
                  <circle cx="60" cy="60" r="26" fill="none" stroke="#fff" strokeWidth="2" />
                  <circle cx="60" cy="60" r="42" fill="none" stroke="#fff" strokeWidth="2" />
                </svg>
                <p className="font-mono text-[9.5px] uppercase" style={{ letterSpacing: "0.12em", color: "rgba(237,241,236,.7)" }}>
                  Saldo consolidado
                </p>
                <div className="font-mono text-[25px] font-medium mt-1.5" style={{ letterSpacing: "-0.01em" }}>
                  R$ 12.480<span style={{ opacity: 0.6 }}>,30</span>
                </div>
                <div className="font-mono text-[11px] mt-2" style={{ color: "#9fe6ce" }}>▲ R$ 2.140 este mês</div>
              </div>
              {[
                { label: "Entradas", value: "R$ 6.500", width: "70%" },
                { label: "Saídas", value: "R$ 4.360", width: "54%" },
              ].map(({ label, value, width }) => (
                <div
                  key={label}
                  className="rounded-2xl p-4"
                  style={{ background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "0 1px 3px rgba(40,46,42,.05)" }}
                >
                  <p className="font-mono text-[9.5px] uppercase" style={{ letterSpacing: "0.12em", color: "var(--text-muted)" }}>{label}</p>
                  <div className="font-mono text-[19px] font-medium mt-2" style={{ color: "var(--text-strong)" }}>{value}</div>
                  <BarPlaceholder width={width} />
                </div>
              ))}
            </div>

            {/* Chart */}
            <div
              className="rounded-2xl p-[18px_20px]"
              style={{ background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "0 1px 3px rgba(40,46,42,.05)" }}
            >
              <div className="flex justify-between items-baseline mb-4">
                <span className="font-display text-[17px]" style={{ color: "var(--text-strong)" }}>Gastos por mês</span>
                <span className="font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>jan – jun</span>
              </div>
              <div className="flex items-end gap-3.5 h-[120px]">
                {[
                  { month: "jan", h: 54, active: false },
                  { month: "fev", h: 72, active: false },
                  { month: "mar", h: 48, active: false },
                  { month: "abr", h: 88, active: false },
                  { month: "mai", h: 64, active: false },
                  { month: "jun", h: 96, active: true },
                ].map(({ month, h, active }) => (
                  <div key={month} className="flex-1 flex flex-col items-center gap-1.5">
                    <div
                      className="w-full rounded-t-[6px]"
                      style={{ height: h, background: active ? "var(--brand)" : "var(--bar-bg)" }}
                    />
                    <span
                      className="font-mono text-[9px]"
                      style={{ color: active ? "var(--brand)" : "var(--text-faint)", fontWeight: active ? 600 : 400 }}
                    >
                      {month}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div
              className="rounded-2xl px-5 py-1"
              style={{ background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "0 1px 3px rgba(40,46,42,.05)" }}
            >
              <div className="flex justify-between items-center py-3.5" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <span className="font-display text-[17px]" style={{ color: "var(--text-strong)" }}>Atividade recente</span>
                <span className="text-[12px] font-semibold" style={{ color: "var(--brand)" }}>Ver tudo</span>
              </div>
              {[
                { name: "Posto Shell", cat: "Transporte · hoje", amount: "− R$ 187,40", positive: false },
                { name: "Salário · Acme", cat: "Renda · hoje", amount: "+ R$ 6.500,00", positive: true },
                { name: "Mercado Pão", cat: "Mercado · ontem", amount: "− R$ 312,90", positive: false },
              ].map(({ name, cat, amount, positive }, i, arr) => (
                <div
                  key={name}
                  className="flex items-center gap-3.5 py-3.5"
                  style={{ borderBottom: i < arr.length - 1 ? "1px solid var(--border-subtle)" : "none" }}
                >
                  <div
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                    style={{ background: "var(--surface-chip)" }}
                  >
                    <div className="w-4 h-4 rounded opacity-60" style={{ background: "var(--brand)" }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13.5px] font-medium" style={{ color: "var(--text-strong)" }}>{name}</div>
                    <div className="text-[11px]" style={{ color: "var(--text-faint)" }}>{cat}</div>
                  </div>
                  <div className="font-mono text-[13px]" style={{ color: positive ? "var(--brand)" : "var(--text-strong)" }}>
                    {amount}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-[18px]">
            {/* AI insight */}
            <div
              className="rounded-2xl p-[18px]"
              style={{ background: "var(--coral-100)", border: "1px solid var(--coral-200)" }}
            >
              <div className="flex gap-3 items-center">
                <div
                  className="w-8 h-8 rounded-[10px] shrink-0 flex items-center justify-center font-mono font-bold text-[15px]"
                  style={{ background: "var(--coral-500)", color: "#fff" }}
                >
                  ✦
                </div>
                <p className="font-mono text-[9.5px] uppercase" style={{ letterSpacing: "0.12em", color: "var(--coral-700)" }}>
                  Insight preditivo
                </p>
              </div>
              <div className="font-display text-[19px] mt-3.5" style={{ lineHeight: 1.2, color: "var(--ink-900)" }}>
                Atenção ao dia 25
              </div>
              <p className="text-[12.5px] mt-1.5 leading-relaxed" style={{ color: "var(--text-body)" }}>
                Pelo seu fluxo, o saldo pode ficar negativo. Adiar 2 assinaturas resolve.
              </p>
              <div
                className="h-[38px] rounded-[10px] flex items-center justify-center text-[13px] font-semibold mt-3.5 cursor-pointer hover:opacity-90 transition-opacity"
                style={{ background: "var(--coral-500)", color: "#fff" }}
              >
                Ver plano do copiloto
              </div>
            </div>

            {/* Copilot prompt */}
            <div
              className="rounded-2xl p-[18px]"
              style={{ background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "0 1px 3px rgba(40,46,42,.05)" }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-[30px] h-[30px] rounded-[9px] flex items-center justify-center text-sm font-bold"
                  style={{ background: "var(--grad-onboarding)", color: "#fff" }}
                >
                  ✦
                </div>
                <span className="text-[14px] font-semibold" style={{ color: "var(--text-strong)" }}>Copiloto Lake</span>
              </div>
              <div className="mt-3.5 flex flex-col gap-2.5">
                {["Quanto gastei com combustível?", "Onde posso economizar?"].map((q) => (
                  <div
                    key={q}
                    className="rounded-full px-3.5 py-2.5 text-[12px] cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ border: "1px solid var(--border-default)", color: "var(--text-body)" }}
                  >
                    {q}
                  </div>
                ))}
              </div>
              <div
                className="h-[42px] rounded-xl flex items-center px-3.5 gap-2.5 mt-3 text-[12.5px]"
                style={{ border: "1px solid var(--border-default)", background: "var(--surface-card)", color: "var(--text-faint)" }}
              >
                <span className="flex-1">Pergunte sobre suas finanças…</span>
                <div
                  className="w-7 h-7 rounded-[8px] shrink-0"
                  style={{ background: "var(--brand)" }}
                />
              </div>
            </div>

            {/* Goals */}
            <div
              className="rounded-2xl p-[18px]"
              style={{ background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "0 1px 3px rgba(40,46,42,.05)" }}
            >
              <div className="flex justify-between items-baseline mb-3.5">
                <span className="font-display text-[16px]" style={{ color: "var(--text-strong)" }}>Suas metas</span>
                <span className="text-[11.5px] font-semibold" style={{ color: "var(--brand)" }}>Nova</span>
              </div>
              <div className="flex flex-col gap-3.5">
                {[
                  { label: "Viagem", pct: 68 },
                  { label: "Reserva", pct: 45 },
                ].map(({ label, pct }) => (
                  <div key={label}>
                    <div className="flex justify-between text-[12.5px] mb-1.5">
                      <span style={{ color: "var(--text-body)" }}>{label}</span>
                      <span className="font-mono" style={{ color: "var(--text-muted)" }}>{pct}%</span>
                    </div>
                    <div className="h-[7px] rounded-full" style={{ background: "var(--bar-bg)" }}>
                      <div
                        className="h-[7px] rounded-full"
                        style={{ width: `${pct}%`, background: "var(--brand)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────── Page ────────────────

export default function HomePage() {
  return (
    <>
      <MobileHome />
      <DesktopHome />
    </>
  );
}
