import React, { useRef, useEffect, useState } from 'react';

// ─── Config ────────────────────────────────────────────────────────────────
const R = 50;          // ring radius
const STROKE = 3.5;    // ring stroke width
const SIZE = (R + STROKE + 1) * 2;   // SVG canvas size ≈ 81
const CIRC = 2 * Math.PI * R;        // full circumference

// ─── Rolling digit ──────────────────────────────────────────────────────────
// Each digit position gets its own <RollingDigit>.
// When `value` changes, the incoming digit plays `digitRollIn`.
// Old digit is temporarily shown via a positioned sibling that exits upward.
const RollingDigit: React.FC<{ value: string }> = ({ value }) => {
    const prevRef = useRef<string>(value);
    // animKey triggers re-mount of the digit span → replays the CSS animation
    const [animKey, setAnimKey] = useState(0);
    const [prevValue, setPrevValue] = useState(value);
    const [showPrev, setShowPrev] = useState(false);

    useEffect(() => {
        if (value !== prevRef.current) {
            setPrevValue(prevRef.current);
            prevRef.current = value;
            setShowPrev(true);
            setAnimKey((k) => k + 1);
            // hide the outgoing digit after animation completes
            const t = setTimeout(() => setShowPrev(false), 220);
            return () => clearTimeout(t);
        }
    }, [value]);

    return (
        <span
            style={{
                display: 'inline-block',
                position: 'relative',
                overflow: 'hidden',
                width: '0.62em',
                height: '1.15em',
                verticalAlign: 'middle',
            }}
        >
            {/* Outgoing digit — exits upward */}
            {showPrev && (
                <span
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        textAlign: 'center',
                        animation: 'digitRollOut 0.22s cubic-bezier(0.55, 0, 0.45, 1) forwards',
                    }}
                >
                    {prevValue}
                </span>
            )}
            {/* Incoming digit — enters from below */}
            <span
                key={animKey}
                style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'center',
                    animation: animKey > 0
                        ? 'digitRollIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) forwards'
                        : 'none',
                }}
            >
                {value}
            </span>
        </span>
    );
};

// ─── Main component ─────────────────────────────────────────────────────────
interface CircularTimerProps {
    seconds: number;     // total elapsed seconds
    isVisible: boolean;  // controls mount/unmount with exit animation
}

export const CircularTimer: React.FC<CircularTimerProps> = ({ seconds, isVisible }) => {
    const [mounted, setMounted] = useState(false);
    const [exiting, setExiting] = useState(false);
    const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Slide-in when first shown
    useEffect(() => {
        if (isVisible) {
            setExiting(false);
            setMounted(true);
        } else if (mounted) {
            // Trigger exit animation, then unmount
            setExiting(true);
            exitTimerRef.current = setTimeout(() => {
                setMounted(false);
                setExiting(false);
            }, 320);
        }
        return () => {
            if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        };
    }, [isVisible]); // eslint-disable-line react-hooks/exhaustive-deps

    if (!mounted) return null;

    // ── Derived time parts ──────────────────────────────────────────────────
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');

    const hh = pad(h);
    const mm = pad(m);
    const ss = pad(s);

    // Progress ring: seconds hand sweeps 0→59 each minute (never shrinks back)
    const progress = (seconds % 60) / 60;
    const dashOffset = CIRC * (1 - progress);

    return (
        <div
            className={`circular-timer-widget${exiting ? ' exiting' : ''}`}
            style={{ width: SIZE, height: SIZE }}
        >
            <svg
                width={SIZE}
                height={SIZE}
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                style={{ display: 'block' }}
            >
                <defs>
                    <linearGradient id="ctGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                    {/* Glow filter */}
                    <filter id="ctGlow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    {/* Subtle clock-face radial */}
                    <radialGradient id="ctBg" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(56,189,248,0.06)" />
                        <stop offset="100%" stopColor="rgba(10,15,30,0.95)" />
                    </radialGradient>
                </defs>

                {/* Clock face background */}
                <circle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={R}
                    fill="url(#ctBg)"
                    stroke="rgba(56,189,248,0.12)"
                    strokeWidth={STROKE}
                />

                {/* Tick marks (12 ticks like a clock) */}
                {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
                    const inner = R - 5;
                    const outer = R - 2;
                    const x1 = SIZE / 2 + inner * Math.cos(angle);
                    const y1 = SIZE / 2 + inner * Math.sin(angle);
                    const x2 = SIZE / 2 + outer * Math.cos(angle);
                    const y2 = SIZE / 2 + outer * Math.sin(angle);
                    return (
                        <line
                            key={i}
                            x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke="rgba(56,189,248,0.2)"
                            strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
                            strokeLinecap="round"
                        />
                    );
                })}

                {/* Track ring (faint) */}
                <circle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={R}
                    fill="none"
                    stroke="rgba(56,189,248,0.08)"
                    strokeWidth={STROKE}
                />

                {/* Progress arc */}
                <circle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={R}
                    fill="none"
                    stroke="url(#ctGrad)"
                    strokeWidth={STROKE}
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    strokeDashoffset={dashOffset}
                    transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
                    filter="url(#ctGlow)"
                    style={{ transition: 'stroke-dashoffset 0.85s cubic-bezier(0.4, 0, 0.2, 1)' }}
                />

                {/* Bright dot at the progress tip */}
                {seconds > 0 && (
                    <circle
                        cx={SIZE / 2 + R * Math.cos((progress * 2 * Math.PI) - Math.PI / 2)}
                        cy={SIZE / 2 + R * Math.sin((progress * 2 * Math.PI) - Math.PI / 2)}
                        r={2.5}
                        fill="#38bdf8"
                        style={{ filter: 'drop-shadow(0 0 4px #38bdf8)', transition: 'all 0.85s cubic-bezier(0.4,0,0.2,1)' }}
                    />
                )}
            </svg>

            {/* ── Digit display centred inside ring ── */}
            <div className="circular-timer-inner">
                {/* Label */}
                <span
                    style={{
                        fontSize: '7px',
                        letterSpacing: '0.12em',
                        color: 'rgba(56,189,248,0.5)',
                        textTransform: 'uppercase',
                        marginBottom: '1px',
                        fontFamily: 'JetBrains Mono, monospace',
                    }}
                >
                    elapsed
                </span>

                {/* Hours (only if > 0) */}
                {h > 0 && (
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '9px',
                            color: '#94a3b8',
                            gap: '0px',
                            lineHeight: 1,
                            marginBottom: '1px',
                        }}
                    >
                        <RollingDigit value={hh[0]} />
                        <RollingDigit value={hh[1]} />
                        <span style={{ opacity: 0.4, margin: '0 1px' }}>h</span>
                    </div>
                )}

                {/* MM:SS — main display */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: h > 0 ? '12px' : '14px',
                        fontWeight: 700,
                        color: '#e2e8f0',
                        lineHeight: 1,
                        gap: '0',
                    }}
                >
                    <RollingDigit value={mm[0]} />
                    <RollingDigit value={mm[1]} />
                    <span
                        style={{
                            color: 'rgba(56,189,248,0.6)',
                            margin: '0 1px',
                            animation: 'blink 1s step-end infinite',
                        }}
                    >
                        :
                    </span>
                    <RollingDigit value={ss[0]} />
                    <RollingDigit value={ss[1]} />
                </div>
            </div>
        </div>
    );
};
