"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ── Step 0: Welcome
// ── Step 1: Signup / SSO
// ── Step 2: Email verification
// ── Step 3: Risk profile
// ── Step 4: Monthly income (optional)
// ── Step 5: Notification preferences
// ── Step 6: Add first account
// ── Step 7: Success

const MOBILE_PROGRESS: Record<number, number> = {
  0: 0, 1: 1, 2: 2, 3: 3, 4: 3, 5: 3, 6: 4, 7: 5,
};

const DESKTOP_BIG_STEP: Record<number, number> = {
  0: 0, 1: 1, 2: 2, 3: 3, 4: 3, 5: 3, 6: 4, 7: 5,
};

const RAIL_COPY: Record<number, { line1: string; accent: string }> = {
  1: { line1: "Comece em", accent: "três minutos" },
  2: { line1: "Quase lá.\nSó", accent: "confirmar" },
  3: { line1: "Para te dar conselhos", accent: "sob medida" },
  4: { line1: "Metas e alertas", accent: "no seu ritmo" },
  5: { line1: "Avisamos\n", accent: "antes do problema" },
  6: { line1: "Uma conta já\ndestrava os", accent: "insights" },
};

const DESKTOP_STEPS = [
  { n: 1, label: "Criar conta" },
  { n: 2, label: "Verificar email" },
  { n: 3, label: "Seu perfil" },
  { n: 4, label: "Conectar conta" },
  { n: 5, label: "Pronto" },
];

// ──────────────── Shared primitives ────────────────

function LakeLogomark({ size = 28 }: { size?: number }) {
  const cx = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cx} r={size * 0.21} fill="none" stroke="#7cc9b6" strokeWidth="2" opacity=".9" />
      <circle cx={cx} cy={cx} r={size * 0.38} fill="none" stroke="#7cc9b6" strokeWidth="1.5" opacity=".55" />
    </svg>
  );
}

function ProgressBar({ filled }: { filled: number }) {
  return (
    <div className="flex gap-1.5 mb-[18px] md:hidden">
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full transition-all duration-300"
          style={{ background: i < filled ? "var(--brand)" : "var(--progress-bg)" }}
        />
      ))}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-mono text-[10px] uppercase mb-2.5"
      style={{ letterSpacing: "0.16em", color: "var(--brand)" }}
    >
      {children}
    </p>
  );
}

function Heading({ children, large }: { children: React.ReactNode; large?: boolean }) {
  return (
    <h1
      className={`font-display font-medium leading-none ${large ? "text-[30px] md:text-[34px]" : "text-[25px] md:text-[30px]"}`}
      style={{ letterSpacing: "-0.01em", lineHeight: 1.12, color: "var(--text-strong)" }}
    >
      {children}
    </h1>
  );
}

function Muted({ children, tiny }: { children: React.ReactNode; tiny?: boolean }) {
  return (
    <p
      className={`leading-relaxed mt-2 ${tiny ? "text-[10.5px]" : "text-[12.5px]"}`}
      style={{ color: "var(--text-muted)", lineHeight: 1.5 }}
    >
      {children}
    </p>
  );
}

function BtnCoral({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="h-12 w-full rounded-[13px] flex items-center justify-center gap-2 font-semibold text-sm cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
      style={{ background: "var(--accent)", color: "#fff" }}
    >
      {children}
    </button>
  );
}

function BtnOutline({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="h-12 w-full rounded-[13px] flex items-center justify-center gap-2 font-semibold text-sm cursor-pointer hover:opacity-80 active:scale-[0.98] transition-all"
      style={{ border: "1px solid var(--border-default)", color: "var(--text-strong)", background: "var(--surface-card)" }}
    >
      {children}
    </button>
  );
}

function BtnGhost({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="h-12 w-full flex items-center justify-center font-semibold text-sm cursor-pointer hover:opacity-70 transition-opacity"
      style={{ color: "var(--text-muted)" }}
    >
      {children}
    </button>
  );
}

function InputField({ placeholder, prefix }: { placeholder: string; prefix?: string }) {
  return (
    <div
      className="h-[50px] rounded-xl flex items-center px-3.5 gap-2.5 text-[13px]"
      style={{ border: "1px solid var(--border-default)", background: "var(--surface-card)", color: "var(--text-muted)" }}
    >
      {prefix && (
        <span className="font-mono shrink-0" style={{ color: "var(--text-strong)" }}>
          {prefix}
        </span>
      )}
      <span>{placeholder}</span>
    </div>
  );
}

function Chip({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <div
      className="h-[34px] px-3.5 rounded-full flex items-center text-[11.5px] shrink-0"
      style={{
        border: active ? `1.4px solid var(--brand)` : `1px solid var(--border-default)`,
        background: active ? "var(--brand-light)" : "transparent",
        color: active ? "var(--text-strong)" : "var(--text-muted)",
      }}
    >
      {children}
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <div
      className="shrink-0 h-6 w-[42px] rounded-full flex items-center px-[3px]"
      style={{ background: on ? "var(--toggle-on)" : "var(--toggle-off)", justifyContent: on ? "flex-end" : "flex-start" }}
    >
      <div className="w-[18px] h-[18px] rounded-full" style={{ background: "#fff" }} />
    </div>
  );
}

function BarPlaceholder({ width = "100%" }: { width?: string }) {
  return (
    <div
      className="h-[8px] rounded-[3px] mt-1.5"
      style={{ background: "var(--bar-bg)", width }}
    />
  );
}

// ──────────────── Desktop Rail ────────────────

function DesktopRail({ step }: { step: number }) {
  const bigStep = DESKTOP_BIG_STEP[step];
  const copy = RAIL_COPY[step];
  return (
    <div
      className="hidden md:flex w-[312px] shrink-0 flex-col p-8 relative overflow-hidden"
      style={{ background: "var(--grad-onboarding)", color: "#edf1ec" }}
    >
      <svg className="absolute right-[-80px] bottom-[-100px] pointer-events-none" width="300" height="300" viewBox="0 0 300 300" style={{ opacity: 0.12 }}>
        <circle cx="150" cy="150" r="65" fill="none" stroke="#7cc9b6" strokeWidth="2" />
        <circle cx="150" cy="150" r="112" fill="none" stroke="#7cc9b6" strokeWidth="1.5" />
        <circle cx="150" cy="150" r="150" fill="none" stroke="#7cc9b6" strokeWidth="1.2" />
      </svg>

      <div className="flex items-center gap-2.5">
        <LakeLogomark size={30} />
        <span className="font-display text-xl font-semibold">Lake</span>
      </div>

      {copy && (
        <div className="font-display text-2xl mt-8" style={{ lineHeight: 1.18 }}>
          {copy.line1.split("\n").map((line, i) => (
            <span key={i}>{line}{i < copy.line1.split("\n").length - 1 && <br />}</span>
          ))}
          {" "}<span className="italic" style={{ color: "#9fe6ce" }}>{copy.accent}</span>.
        </div>
      )}

      <div className="mt-7 flex flex-col">
        {DESKTOP_STEPS.map(({ n, label }) => {
          const done = n < bigStep;
          const current = n === bigStep;
          const next = n > bigStep;
          return (
            <div key={n} className={`flex items-center gap-3 py-2.5 ${next ? "opacity-60" : ""}`}>
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0"
                style={{
                  background: done ? "rgba(124,201,182,.9)" : current ? "var(--coral-500)" : "transparent",
                  border: next ? "1.5px solid rgba(237,241,236,.32)" : "none",
                  color: done ? "#06322b" : current ? "#fff" : "rgba(237,241,236,.6)",
                }}
              >
                {done ? "✓" : n}
              </div>
              <span className="text-[13.5px]">{label}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-auto font-mono text-[10px]" style={{ color: "rgba(237,241,236,.55)" }}>
        Certificado LGPD · Open Finance Brasil
      </div>
    </div>
  );
}

// ──────────────── Step wrapper (steps 1–6) ────────────────

function StepLayout({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg-app)" }}>
      <DesktopRail step={step} />
      <div className="flex-1 flex items-center justify-center px-5 py-8 md:px-12 md:py-12">
        <div className="w-full max-w-[432px] flex flex-col">
          <ProgressBar filled={MOBILE_PROGRESS[step]} />
          {children}
        </div>
      </div>
    </div>
  );
}

// ──────────────── Step 0: Welcome ────────────────

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-5 relative overflow-hidden"
      style={{ background: "var(--grad-onboarding)", color: "#edf1ec" }}
    >
      <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" width="560" height="560" viewBox="0 0 560 560" style={{ opacity: 0.14 }}>
        <circle cx="280" cy="280" r="120" fill="none" stroke="#7cc9b6" strokeWidth="2" />
        <circle cx="280" cy="280" r="200" fill="none" stroke="#7cc9b6" strokeWidth="1.6" />
        <circle cx="280" cy="280" r="280" fill="none" stroke="#7cc9b6" strokeWidth="1.4" />
      </svg>

      <div className="relative max-w-sm w-full">
        <svg className="mx-auto mb-1.5" width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="17" fill="none" stroke="#7cc9b6" strokeWidth="2" opacity=".85" />
          <circle cx="48" cy="48" r="30" fill="none" stroke="#7cc9b6" strokeWidth="1.7" opacity=".45" />
          <circle cx="48" cy="48" r="44" fill="none" stroke="#7cc9b6" strokeWidth="1.4" opacity=".22" />
        </svg>

        <div className="font-display text-[30px] font-semibold">Lake</div>

        <p className="font-mono text-[10px] uppercase mt-4" style={{ letterSpacing: "0.16em", color: "rgba(169,199,190,1)" }}>
          Finanças pessoais com IA
        </p>

        <h1 className="font-display text-[32px] md:text-[44px] mt-3" style={{ lineHeight: 1.06 }}>
          Seu dinheiro,<br />
          <span className="italic" style={{ color: "#9fe6ce" }}>em paz</span>.
        </h1>

        <p className="text-base leading-relaxed mt-4 max-w-[360px] mx-auto" style={{ color: "rgba(237,241,236,.78)" }}>
          Seu consultor financeiro com IA — antecipa problemas, sugere soluções e automatiza sua rotina.
        </p>

        <div className="flex flex-col md:flex-row gap-3 mt-8 w-full md:justify-center">
          <button
            onClick={onNext}
            className="h-12 rounded-[13px] flex items-center justify-center gap-2 font-semibold text-sm px-7 cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
            style={{ background: "var(--coral-500)", color: "#fff" }}
          >
            Criar conta grátis &nbsp;→
          </button>
          <button
            className="h-12 rounded-[13px] flex items-center justify-center gap-2 font-semibold text-sm px-7 cursor-pointer hover:opacity-80 transition-opacity"
            style={{ border: "1px solid rgba(237,241,236,.3)", color: "#edf1ec" }}
          >
            Já tenho conta
          </button>
        </div>

        <div className="flex items-center justify-center gap-5 mt-6 font-mono text-[9.5px]" style={{ color: "rgba(237,241,236,.55)" }}>
          <span>★ 4.8</span>
          <span>Certificado LGPD</span>
          <span>10k+ usuários</span>
        </div>
      </div>
    </div>
  );
}

// ──────────────── Step 1: Signup ────────────────

function SignupStep({ onNext }: { onNext: () => void }) {
  return (
    <StepLayout step={1}>
      <Eyebrow>Passo 1 de 5</Eyebrow>
      <Heading large>Vamos começar</Heading>
      <Muted>Crie sua conta em segundos. Sem cartão, sem compromisso.</Muted>

      <div className="flex flex-col gap-3 mt-6">
        <BtnOutline>
          <span className="font-mono text-[15px] font-normal" style={{ color: "#1c1c1a" }}>G</span>
          Continuar com Google
        </BtnOutline>
        <BtnOutline>
          <span className="font-mono text-[15px]">⌘</span>
          Continuar com Apple
        </BtnOutline>
      </div>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px" style={{ background: "var(--border-default)" }} />
        <span className="font-mono text-[10px]" style={{ color: "var(--text-faint)" }}>OU</span>
        <div className="flex-1 h-px" style={{ background: "var(--border-default)" }} />
      </div>

      <div className="flex flex-col gap-3">
        <InputField placeholder="Seu email" />
        <InputField placeholder="Crie uma senha" />
      </div>

      <div className="mt-auto pt-6">
        <BtnCoral onClick={onNext}>Criar conta</BtnCoral>
        <Muted tiny>
          <span className="text-center block mt-3" style={{ color: "var(--text-faint)" }}>
            Ao continuar, você aceita os Termos e a Política de Privacidade.
          </span>
        </Muted>
      </div>
    </StepLayout>
  );
}

// ──────────────── Step 2: Email Verification ────────────────

function VerifyStep({ onNext }: { onNext: () => void }) {
  const boxes = [
    { value: "4", filled: true },
    { value: "9", filled: true },
    { value: "·", cursor: true },
    { value: "" },
    { value: "" },
    { value: "" },
  ];

  return (
    <StepLayout step={2}>
      <div
        className="w-[52px] h-[52px] rounded-[15px] flex items-center justify-center mb-4 shrink-0"
        style={{ background: "var(--brand-light)" }}
      >
        <div
          className="w-6 h-[18px] rounded-[3px]"
          style={{ border: "1.6px solid var(--brand)" }}
        />
      </div>

      <Eyebrow>Passo 2 de 5</Eyebrow>
      <Heading large>Confirme seu email</Heading>
      <Muted>
        Enviamos um código de 6 dígitos para{" "}
        <span className="font-mono text-xs" style={{ color: "var(--text-strong)" }}>
          ana@email.com
        </span>
      </Muted>

      <div className="flex gap-2.5 mt-6">
        {boxes.map((box, i) => (
          <div
            key={i}
            className="flex-1 h-[54px] rounded-xl flex items-center justify-center font-mono text-[22px]"
            style={{
              border: box.filled
                ? `1.6px solid var(--brand)`
                : `1px solid var(--border-default)`,
              background: box.filled ? "var(--brand-light)" : "transparent",
              color: box.cursor ? "var(--text-faint)" : "var(--text-strong)",
            }}
          >
            {box.value}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <BtnCoral onClick={onNext}>Verificar</BtnCoral>
        <p className="text-[12.5px] text-center mt-3.5" style={{ color: "var(--text-muted)" }}>
          Não recebeu?{" "}
          <span className="font-semibold" style={{ color: "var(--brand)" }}>Reenviar código</span>
          {" · "}0:28
        </p>
      </div>
    </StepLayout>
  );
}

// ──────────────── Step 3: Risk Profile ────────────────

function RiskStep({ onNext }: { onNext: () => void }) {
  const options = [
    { label: "Prefere segurança", selected: false },
    { label: "Equilibra risco e retorno", selected: true },
    { label: "Busca o maior retorno", selected: false },
  ];

  return (
    <StepLayout step={3}>
      <Eyebrow>Passo 3 de 5 · Seu perfil</Eyebrow>
      <Heading>Se o mercado oscila, você…</Heading>
      <Muted>Uma pergunta rápida para personalizar suas metas.</Muted>

      <div className="flex flex-col gap-3 mt-5">
        {options.map(({ label, selected }) => (
          <div
            key={label}
            className="rounded-2xl p-[15px] flex gap-3 items-center cursor-pointer"
            style={{
              border: selected ? `1.6px solid var(--surface-selected-border)` : `1px solid var(--border-default)`,
              background: selected ? "var(--surface-selected-bg)" : "var(--surface-card)",
              boxShadow: "0 1px 3px rgba(40,46,42,.05)",
            }}
          >
            <div
              className="w-[38px] h-[38px] rounded-xl flex items-center justify-center shrink-0"
              style={{ background: selected ? "var(--accent-light)" : "var(--surface-chip)" }}
            >
              <div
                className="w-4 h-4 rounded-[5px]"
                style={{ background: selected ? "var(--accent)" : "var(--brand)", opacity: selected ? 1 : 0.6 }}
              />
            </div>
            <div className="flex-1">
              <div className="text-[14px] font-semibold" style={{ color: "var(--text-strong)" }}>{label}</div>
              <BarPlaceholder width={label.length > 20 ? "88%" : label.length > 16 ? "80%" : "72%"} />
            </div>
            {selected && (
              <div
                className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[13px] font-bold shrink-0"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                ✓
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <BtnCoral onClick={onNext}>Continuar</BtnCoral>
      </div>
    </StepLayout>
  );
}

// ──────────────── Step 4: Monthly Income ────────────────

function IncomeStep({ onNext, onSkip }: { onNext: () => void; onSkip: () => void }) {
  const ranges = [
    { label: "3k", active: false },
    { label: "6,5k", active: true },
    { label: "10k", active: false },
    { label: "+15k", active: false },
  ];

  return (
    <StepLayout step={4}>
      <Eyebrow>Passo 3 de 5 · Opcional</Eyebrow>
      <Heading large>Qual sua renda mensal?</Heading>
      <Muted>Ajuda a calibrar metas e alertas. Fica só com você — e dá para pular.</Muted>

      <div className="text-center mt-8">
        <div className="font-mono text-[40px] font-medium" style={{ letterSpacing: "-0.01em", color: "var(--income-amount-color)" }}>
          R$ 6.500<span style={{ opacity: 0.4 }}>,00</span>
        </div>
        <div className="inline-block w-[1.5px] h-7 ml-0.5 -mb-1" style={{ background: "var(--accent)" }} />
      </div>

      <div className="flex gap-2.5 mt-6">
        {ranges.map(({ label, active }) => (
          <Chip key={label} active={active}>{label}</Chip>
        ))}
      </div>

      <div className="mt-auto pt-6 flex flex-col gap-0">
        <BtnCoral onClick={onNext}>Continuar</BtnCoral>
        <BtnGhost onClick={onSkip}>Pular por agora</BtnGhost>
      </div>
    </StepLayout>
  );
}

// ──────────────── Step 5: Notifications ────────────────

function AlertsStep({ onNext }: { onNext: () => void }) {
  const items = [
    { label: "Orçamento em 80%", on: true },
    { label: "Orçamento estourado", on: true },
    { label: "Meta concluída", on: true },
    { label: "Cobrança duplicada", on: false },
  ];

  return (
    <StepLayout step={5}>
      <Eyebrow>Passo 3 de 5 · Avisos</Eyebrow>
      <Heading>O que você quer saber primeiro?</Heading>
      <Muted>Avisamos antes do problema acontecer. Ajuste quando quiser.</Muted>

      <div
        className="mt-[18px] rounded-2xl overflow-hidden"
        style={{ border: "1px solid var(--border-default)", background: "var(--surface-card)" }}
      >
        {items.map(({ label, on }, i) => (
          <div
            key={label}
            className="flex items-center justify-between px-4 py-3.5"
            style={{ borderBottom: i < items.length - 1 ? "1px solid var(--border-subtle)" : "none" }}
          >
            <div className="flex-1 pr-3">
              <div className="text-[13.5px] font-semibold" style={{ color: "var(--text-strong)" }}>
                {label}
              </div>
              <BarPlaceholder width={i === 0 ? "70%" : i === 1 ? "64%" : i === 2 ? "58%" : "74%"} />
            </div>
            <Toggle on={on} />
          </div>
        ))}
      </div>

      <p className="text-[10.5px] mt-2.5" style={{ color: "var(--text-faint)" }}>
        Push ativo por padrão · email opcional
      </p>

      <div className="mt-auto pt-5">
        <BtnCoral onClick={onNext}>Continuar</BtnCoral>
      </div>
    </StepLayout>
  );
}

// ──────────────── Step 6: Add Account ────────────────

function ConnectStep({ onNext }: { onNext: () => void }) {
  const types = [
    { label: "Corrente", active: true },
    { label: "Poupança", active: false },
    { label: "Cartão", active: false },
    { label: "Investim.", active: false },
  ];

  return (
    <StepLayout step={6}>
      <Eyebrow>Passo 4 de 5</Eyebrow>
      <Heading>Conecte sua primeira conta</Heading>

      <div
        className="mt-4 rounded-2xl p-[15px] flex gap-3 items-center opacity-65"
        style={{ border: "1px solid var(--border-default)", background: "var(--surface-card)" }}
      >
        <div
          className="w-[38px] h-[38px] rounded-[13px] flex items-center justify-center shrink-0"
          style={{ background: "var(--surface-chip)" }}
        >
          <div className="w-[18px] h-[18px] rounded-[5px] opacity-70" style={{ background: "var(--brand)" }} />
        </div>
        <div className="flex-1">
          <div className="text-[13.5px] font-semibold" style={{ color: "var(--text-strong)" }}>Conexão automática</div>
          <div className="text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>Open Finance · sincroniza tudo sozinho</div>
        </div>
        <div
          className="font-mono text-[9px] uppercase px-2 py-1 rounded-full"
          style={{ letterSpacing: "0.08em", background: "var(--border-subtle)", color: "var(--text-muted)" }}
        >
          Em breve
        </div>
      </div>

      <div className="flex items-center gap-3 my-4">
        <div className="flex-1 h-px" style={{ background: "var(--border-default)" }} />
        <span className="font-mono text-[9.5px]" style={{ color: "var(--text-faint)", letterSpacing: "0.08em" }}>ADICIONE MANUALMENTE</span>
        <div className="flex-1 h-px" style={{ background: "var(--border-default)" }} />
      </div>

      <div className="flex gap-2 flex-wrap">
        {types.map(({ label, active }) => (
          <Chip key={label} active={active}>{label}</Chip>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 mt-3.5">
        <InputField placeholder="Nome da conta · ex. Conta Bradesco" />
        <InputField placeholder="Saldo inicial" prefix="R$" />
      </div>

      <div className="mt-auto pt-6">
        <BtnCoral onClick={onNext}>Adicionar conta</BtnCoral>
      </div>
    </StepLayout>
  );
}

// ──────────────── Step 7: Success ────────────────

function SuccessStep({ onNext }: { onNext: () => void }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-5 relative overflow-hidden"
      style={{ background: "var(--grad-onboarding)", color: "#edf1ec" }}
    >
      <svg className="absolute right-[-100px] top-[-120px] pointer-events-none" width="420" height="420" viewBox="0 0 420 420" style={{ opacity: 0.13 }}>
        <circle cx="210" cy="210" r="90" fill="none" stroke="#7cc9b6" strokeWidth="2" />
        <circle cx="210" cy="210" r="150" fill="none" stroke="#7cc9b6" strokeWidth="1.6" />
        <circle cx="210" cy="210" r="210" fill="none" stroke="#7cc9b6" strokeWidth="1.4" />
      </svg>

      <div className="relative max-w-sm w-full">
        <svg className="mx-auto" width="124" height="124" viewBox="0 0 124 124">
          <circle cx="62" cy="62" r="46" fill="none" stroke="#7cc9b6" strokeWidth="1.5" opacity=".4" />
          <circle cx="62" cy="62" r="30" fill="none" stroke="#7cc9b6" strokeWidth="2" opacity=".16" />
          <circle cx="62" cy="62" r="22" fill="rgba(255,90,60,.18)" stroke="#ff7a60" strokeWidth="2" />
          <path d="M53 62 l6 6 l12 -13" fill="none" stroke="#ff7a60" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <p className="font-mono text-[10px] uppercase mt-3.5" style={{ letterSpacing: "0.16em", color: "#a9c7be" }}>
          Tudo pronto
        </p>

        <h1 className="font-display text-[36px] md:text-[42px] mt-3" style={{ lineHeight: 1.08 }}>
          Você está no{" "}
          <span className="italic" style={{ color: "#9fe6ce" }}>controle</span>.
        </h1>

        <p className="text-[14px] md:text-[15px] leading-relaxed mt-3.5 mx-auto max-w-[360px]" style={{ color: "rgba(237,241,236,.78)" }}>
          Seu copiloto já está analisando seus dados. Os primeiros insights chegam em instantes.
        </p>

        <div className="flex gap-2 justify-center flex-wrap mt-5">
          {["✓ Plano Free ativo", "✓ 1 conta conectada"].map((badge) => (
            <div
              key={badge}
              className="h-[30px] px-3 rounded-full flex items-center gap-1.5 text-[11.5px] font-semibold"
              style={{ background: "rgba(124,201,182,.18)", color: "#9fe6ce" }}
            >
              {badge}
            </div>
          ))}
        </div>

        <button
          onClick={onNext}
          className="mt-8 h-12 rounded-[13px] flex items-center justify-center gap-2 font-semibold text-sm w-full md:w-auto md:px-8 cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
          style={{ background: "var(--coral-500)", color: "#fff" }}
        >
          Ir para o início &nbsp;→
        </button>
      </div>
    </div>
  );
}

// ──────────────── Main Page ────────────────

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  function next() {
    if (step === 7) {
      router.push("/home");
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <>
      {step === 0 && <WelcomeStep onNext={next} />}
      {step === 1 && <SignupStep onNext={next} />}
      {step === 2 && <VerifyStep onNext={next} />}
      {step === 3 && <RiskStep onNext={next} />}
      {step === 4 && <IncomeStep onNext={next} onSkip={() => setStep(5)} />}
      {step === 5 && <AlertsStep onNext={next} />}
      {step === 6 && <ConnectStep onNext={next} />}
      {step === 7 && <SuccessStep onNext={next} />}
    </>
  );
}
