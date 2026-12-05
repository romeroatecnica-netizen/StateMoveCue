import React from 'react';
import { TranslationBundle } from '../i18n/translations';
import { RelocationComparison } from '../utils/stateMoveEngine';

function formatCompactUsd(val: number): string {
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  if (abs >= 1000000) {
    return `${sign}$${(abs / 1000000).toFixed(2)}M`;
  }
  if (abs >= 1000) {
    return `${sign}$${Math.round(abs / 1000)}k`;
  }
  return `${sign}$${Math.round(abs)}`;
}

function formatUsd(val: number): string {
  const sign = val < 0 ? '-' : '';
  return `${sign}$${Math.abs(Math.round(val)).toLocaleString('en-US')}`;
}

interface ComparisonChartsProps {
  comparison: RelocationComparison;
  housingEnabled: boolean;
  t: TranslationBundle;
}

export const StateComparisonChartSvg: React.FC<ComparisonChartsProps> = ({
  comparison,
  housingEnabled,
  t,
}) => {
  const { stateA, stateB } = comparison;
  const maxGross = Math.max(stateA.annualGross, stateB.annualGross, 1);

  const width = 620;
  const height = 228;
  const labelX = 16;
  const barStartX = 112;
  const barMaxWidth = 370;
  const valueX = 496;

  const buildSegments = (b: typeof stateA) => {
    const netPositive = Math.max(0, housingEnabled ? b.annualNetAfterHousing : b.annualTakeHome);
    const housing = housingEnabled ? Math.min(b.annualTakeHome, b.annualHousingTotal) : 0;
    const stateTax = b.stateIncomeTax;
    const fedFicaPre = b.federalIncomeTax + b.totalFicaTax + b.totalPreTax;
    const total = Math.max(netPositive + housing + stateTax + fedFicaPre, maxGross);
    return { netPositive, housing, stateTax, fedFicaPre, total };
  };

  const segA = buildSegments(stateA);
  const segB = buildSegments(stateB);

  const rows = [
    {
      label: `${t.stateALabel} (${stateA.stateCode})`,
      seg: segA,
      netVal: housingEnabled ? stateA.annualNetAfterHousing : stateA.annualTakeHome,
      y: 42,
    },
    {
      label: `${t.stateBLabel} (${stateB.stateCode})`,
      seg: segB,
      netVal: housingEnabled ? stateB.annualNetAfterHousing : stateB.annualTakeHome,
      y: 112,
    },
  ];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-slate-900">{t.chartComparisonTitle}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{t.chartComparisonSubtitle}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[460px]"
          role="img"
          aria-label={t.chartComparisonTitle}
        >
          {/* Baseline grid */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
            const x = barStartX + barMaxWidth * pct;
            return (
              <g key={pct}>
                <line
                  x1={x}
                  y1={24}
                  x2={x}
                  y2={166}
                  stroke="#E2E8F0"
                  strokeDasharray={pct === 0 ? undefined : '3 3'}
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={184}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {formatCompactUsd(maxGross * pct)}
                </text>
              </g>
            );
          })}

          {rows.map((row) => {
            const scale = (v: number) => (v / maxGross) * barMaxWidth;
            const wNet = scale(row.seg.netPositive);
            const wHouse = scale(row.seg.housing);
            const wState = scale(row.seg.stateTax);
            const wFed = scale(row.seg.fedFicaPre);
            const barH = 34;

            return (
              <g key={row.label}>
                <text
                  x={labelX}
                  y={row.y + 21}
                  fill="#0F172A"
                  fontSize="13"
                  fontWeight="600"
                >
                  {row.label}
                </text>

                <rect
                  x={barStartX}
                  y={row.y}
                  width={Math.max(0, wNet)}
                  height={barH}
                  fill="#059669"
                  rx={3}
                />
                <rect
                  x={barStartX + wNet}
                  y={row.y}
                  width={Math.max(0, wHouse)}
                  height={barH}
                  fill="#D97706"
                />
                <rect
                  x={barStartX + wNet + wHouse}
                  y={row.y}
                  width={Math.max(0, wState)}
                  height={barH}
                  fill="#1E40AF"
                />
                <rect
                  x={barStartX + wNet + wHouse + wState}
                  y={row.y}
                  width={Math.max(0, wFed)}
                  height={barH}
                  fill="#94A3B8"
                  rx={2}
                />

                <text
                  x={valueX}
                  y={row.y + 15}
                  fill="#059669"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {formatUsd(row.netVal)}
                </text>
                <text
                  x={valueX}
                  y={row.y + 30}
                  fill="#64748B"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {`${formatCompactUsd(row.seg.stateTax)} state`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#059669] inline-block" />
          {t.legendNetAfterHousing}
        </span>
        {housingEnabled && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706] inline-block" />
            {t.legendHousingPropTax}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#1E40AF] inline-block" />
          {t.legendStateTax}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#94A3B8] inline-block" />
          {t.legendFedFicaPreTax}
        </span>
      </div>
    </div>
  );
};

export const BreakEvenCurveSvg: React.FC<ComparisonChartsProps> = ({
  comparison,
  housingEnabled,
  t,
}) => {
  const { curvePoints, stateA, stateB, breakEvenPaycheckGross, breakEvenPostHousingGross } =
    comparison;

  const targetNet = housingEnabled ? stateA.annualNetAfterHousing : stateA.annualTakeHome;
  const breakEvenGross = housingEnabled ? breakEvenPostHousingGross : breakEvenPaycheckGross;
  const currentNetB = housingEnabled ? stateB.annualNetAfterHousing : stateB.annualTakeHome;

  const width = 620;
  const height = 250;
  const padLeft = 72;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minX = curvePoints[0]?.grossSalary ?? 40000;
  const maxX = curvePoints[curvePoints.length - 1]?.grossSalary ?? 250000;
  const xSpan = Math.max(1, maxX - minX);

  const yValues = curvePoints.map((p) =>
    housingEnabled ? p.stateBAnnualNetAfterHousing : p.stateBAnnualTakeHome
  );
  yValues.push(targetNet, currentNetB);
  const rawMinY = Math.min(...yValues);
  const rawMaxY = Math.max(...yValues);
  const minY = Math.floor(Math.min(0, rawMinY) / 10000) * 10000;
  const maxY = Math.ceil((rawMaxY * 1.08) / 10000) * 10000;
  const ySpan = Math.max(1, maxY - minY);

  const toSvgX = (gross: number) => padLeft + ((gross - minX) / xSpan) * plotW;
  const toSvgY = (net: number) => padTop + plotH - ((net - minY) / ySpan) * plotH;

  const polylinePoints = curvePoints
    .map((p) => {
      const yVal = housingEnabled ? p.stateBAnnualNetAfterHousing : p.stateBAnnualTakeHome;
      return `${toSvgX(p.grossSalary).toFixed(1)},${toSvgY(yVal).toFixed(1)}`;
    })
    .join(' ');

  const targetY = toSvgY(targetNet);
  const beX = toSvgX(Math.min(maxX, Math.max(minX, breakEvenGross)));
  const beY = toSvgY(targetNet);

  const curX = toSvgX(Math.min(maxX, Math.max(minX, stateB.annualGross)));
  const curY = toSvgY(currentNetB);

  return (
    <div id="break-even" className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-slate-900">{t.chartCurveTitle}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{t.chartCurveSubtitle}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[460px]"
          role="img"
          aria-label={t.chartCurveTitle}
        >
          {/* Horizontal grid ticks */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
            const val = minY + ySpan * pct;
            const y = toSvgY(val);
            return (
              <g key={pct}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray={pct === 0 ? undefined : '3 3'}
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {formatCompactUsd(val)}
                </text>
              </g>
            );
          })}

          {/* Vertical X-axis ticks */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
            const val = minX + xSpan * pct;
            const x = toSvgX(val);
            return (
              <text
                key={pct}
                x={x}
                y={height - 14}
                textAnchor="middle"
                fill="#64748B"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {formatCompactUsd(val)}
              </text>
            );
          })}

          {/* Target State A Net horizontal line */}
          <line
            x1={padLeft}
            y1={targetY}
            x2={width - padRight}
            y2={targetY}
            stroke="#059669"
            strokeWidth={1.75}
            strokeDasharray="6 4"
          />

          {/* State B Net curve */}
          <polyline
            fill="none"
            stroke="#1E40AF"
            strokeWidth={2.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Break-even vertical drop & point */}
          <line
            x1={beX}
            y1={beY}
            x2={beX}
            y2={padTop + plotH}
            stroke="#D97706"
            strokeWidth={1.25}
            strokeDasharray="4 3"
          />
          <circle cx={beX} cy={beY} r={5.5} fill="#D97706" stroke="#FFFFFF" strokeWidth={2} />
          <text
            x={Math.min(width - 110, Math.max(padLeft + 10, beX + 8))}
            y={Math.max(padTop + 14, beY - 10)}
            fill="#B45309"
            fontSize="11"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            {`BE: ${formatCompactUsd(breakEvenGross)}`}
          </text>

          {/* Current State B point */}
          <circle cx={curX} cy={curY} r={5} fill="#1E40AF" stroke="#FFFFFF" strokeWidth={2} />
        </svg>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-0.5 bg-[#059669] inline-block" />
          {`${t.legendStateATarget}: ${formatUsd(targetNet)}`}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-0.5 bg-[#1E40AF] inline-block" />
          {`${t.legendStateBLine} (${stateB.stateCode})`}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D97706] inline-block" />
          {`${t.legendBreakEvenDot}: ${formatUsd(breakEvenGross)}`}
        </span>
      </div>
    </div>
  );
};

interface StateMoveCueSvgProps {
  comparison: RelocationComparison;
  housingEnabled: boolean;
  t: TranslationBundle;
}

export const StateMoveCueSvg: React.FC<StateMoveCueSvgProps> = ({
  comparison,
  housingEnabled,
  t,
}) => {
  const { stateA, stateB, annualTakeHomeDelta, breakEvenPaycheckGross, breakEvenPostHousingGross } =
    comparison;
  const breakEvenTarget = housingEnabled ? breakEvenPostHousingGross : breakEvenPaycheckGross;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-slate-900">{t.schemaTitle}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{t.schemaSubtitle}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 840 162"
          className="w-full h-auto min-w-[600px]"
          role="img"
          aria-label="StateMoveCue deterministic calculation schematic"
        >
          {/* Step 1 */}
          <rect x="8" y="20" width="182" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <text x="22" y="44" fill="#1E40AF" fontSize="11.5" fontWeight="700">
            {t.schemaStep1}
          </text>
          <text x="22" y="72" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            {formatUsd(stateA.annualGross)}
          </text>
          <text x="22" y="94" fill="#475569" fontSize="11">
            {`401k + HSA + Med:`}
          </text>
          <text x="22" y="114" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            {`-${formatUsd(stateA.totalPreTax)}`}
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="190" y1="81" x2="216" y2="81" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="216,76 224,81 216,86" fill="#94A3B8" />

          {/* Step 2 */}
          <rect x="224" y="20" width="186" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <text x="238" y="44" fill="#1E40AF" fontSize="11.5" fontWeight="700">
            {t.schemaStep2}
          </text>
          <text x="238" y="70" fill="#0F172A" fontSize="11.5" fontWeight="600">
            {`${stateA.stateCode} State Tax:`}{' '}
            <tspan fontFamily="IBM Plex Mono, monospace">{formatUsd(stateA.stateIncomeTax)}</tspan>
          </text>
          <text x="238" y="92" fill="#0F172A" fontSize="11.5" fontWeight="600">
            {`${stateB.stateCode} State Tax:`}{' '}
            <tspan fontFamily="IBM Plex Mono, monospace" fill="#059669">{formatUsd(stateB.stateIncomeTax)}</tspan>
          </text>
          <text x="238" y="116" fill="#64748B" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            {`Fed+FICA: ${formatCompactUsd(stateB.federalIncomeTax + stateB.totalFicaTax)}`}
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="410" y1="81" x2="436" y2="81" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="436,76 444,81 436,86" fill="#94A3B8" />

          {/* Step 3 */}
          <rect x="444" y="20" width="186" height="122" rx="8" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.25" />
          <text x="458" y="44" fill="#B45309" fontSize="11.5" fontWeight="700">
            {t.schemaStep3}
          </text>
          <text x="458" y="70" fill="#0F172A" fontSize="11.5" fontWeight="600">
            {`${stateA.stateCode}:`}{' '}
            <tspan fontFamily="IBM Plex Mono, monospace">{`${formatUsd(stateA.monthlyHousingTotal)}/mo`}</tspan>
          </text>
          <text x="458" y="92" fill="#0F172A" fontSize="11.5" fontWeight="600">
            {`${stateB.stateCode}:`}{' '}
            <tspan fontFamily="IBM Plex Mono, monospace">{`${formatUsd(stateB.monthlyHousingTotal)}/mo`}</tspan>
          </text>
          <text x="458" y="116" fill="#92400E" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            {`Prop Tax B: ${formatUsd(stateB.monthlyPropertyTax)}/mo`}
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="630" y1="81" x2="656" y2="81" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="656,76 664,81 656,86" fill="#94A3B8" />

          {/* Step 4 */}
          <rect x="664" y="20" width="168" height="122" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.25" />
          <text x="678" y="44" fill="#047857" fontSize="11.5" fontWeight="700">
            {t.schemaStep4}
          </text>
          <text x="678" y="70" fill="#065F46" fontSize="11.5" fontWeight="600">
            {`Pay Delta:`}
          </text>
          <text x="678" y="88" fill="#059669" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {`${annualTakeHomeDelta >= 0 ? '+' : ''}${formatUsd(annualTakeHomeDelta)}`}
          </text>
          <text x="678" y="110" fill="#065F46" fontSize="11">
            {`Break-Even (${stateB.stateCode}):`}
          </text>
          <text x="678" y="128" fill="#B45309" fontSize="12.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {formatUsd(breakEvenTarget)}
          </text>
        </svg>
      </div>
    </div>
  );
};
