import React from 'react';
import { Crown, CheckCircle2, X, ShieldCheck, Zap, CreditCard } from 'lucide-react';

export default function VipPassModal({
  isMonthlyPassActive = false,
  onToggleTestPass,
  onClose,
}) {
  const perks = [
    { icon: CreditCard, title: '免廣告無限借「百億黑卡」', desc: '卡關時無需看廣告，一鍵直接解鎖 Tier 3 核彈級打臉與 CG 圖鑑' },
    { icon: Zap, title: '離線收益免廣告直接 2 倍領取', desc: '每次上線全額雙倍入帳，掛機成長速度翻倍' },
    { icon: ShieldCheck, title: '全產業常駐 +50% 永久收益加成', desc: '月卡生效期間所有產業秒產自動 ×1.5 倍' },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm">
      <div className="w-full rounded-2xl border border-amber-400/60 bg-gradient-to-b from-[#1b1509] to-[#0c0c10] p-5 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-amber-400">
              <Crown className="h-4 w-4" />
              <span>STARLIGHT BLACK PASS</span>
            </div>
            <h3 className="mt-1 text-lg font-extrabold text-amber-100">星河黑卡月卡（30 天）</h3>
          </div>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {perks.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-black/45 p-3">
                <div className="rounded-lg bg-amber-500/15 p-2 text-amber-300">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-100">{p.title}</div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5">
          {isMonthlyPassActive ? (
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>星河黑卡特權生效中（測試狀態）</span>
              </div>
              <button
                onClick={onToggleTestPass}
                className="w-full rounded-lg py-1.5 text-[11px] text-zinc-500 hover:text-zinc-300"
              >
                （測試用）關閉月卡狀態
              </button>
            </div>
          ) : (
            <button
              onClick={onToggleTestPass}
              className="w-full rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-3 text-sm font-black text-black shadow-[0_0_25px_rgba(212,164,60,0.4)] active:scale-[0.98]"
            >
              NT$ 150 / 月 · 立即開通（MVP 免費體驗）
            </button>
          )}
          <p className="mt-2 text-center text-[10px] text-zinc-500">
            正式版將串接 Stripe / 綠界或 App IAP，目前點擊即可體驗完整免廣告特權
          </p>
        </div>
      </div>
    </div>
  );
}
