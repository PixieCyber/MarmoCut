import { cm } from '../units.js';

// chapa: { width, height } em mm.  plano: uma chapa do resultado.  refilo: em mm.
export default function PlanoChapa({ chapa, plano, refilo }) {
  const W = chapa.width;
  const H = chapa.height;
  // "u" é uma unidade de desenho: espessuras de linha e tamanhos de letra
  // são proporcionais ao tamanho da chapa, para o desenho ficar bom em qualquer medida.
  const u = Math.max(W, H) / 70;

  return (
    <svg
      viewBox={`${-u} ${-u} ${W + 2 * u} ${H + 2 * u}`}
      className="plan"
      role="img"
      aria-label={`Plano de corte da chapa ${plano.index}`}
    >
      <defs>
        <pattern
          id="hachura"
          width={u * 1.6}
          height={u * 1.6}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2={u * 1.6} stroke="#b9b4aa" strokeWidth={u * 0.18} />
        </pattern>
      </defs>

      {/* a chapa inteira, com hachura para mostrar a pedra */}
      <rect x="0" y="0" width={W} height={H} fill="url(#hachura)" stroke="#57534e" strokeWidth={u * 0.25} />

      {/* linha tracejada do refilo */}
      {refilo > 0 && (
        <rect
          x={refilo}
          y={refilo}
          width={W - 2 * refilo}
          height={H - 2 * refilo}
          fill="none"
          stroke="#a8a29e"
          strokeWidth={u * 0.12}
          strokeDasharray={`${u} ${u}`}
        />
      )}

      {/* sobras */}
      {plano.offcuts.map((o, i) => (
        <g key={'sobra' + i}>
          <rect
            x={o.x}
            y={o.y}
            width={o.w}
            height={o.h}
            fill="#fff"
            fillOpacity="0.75"
            stroke="#a8a29e"
            strokeWidth={u * 0.1}
            strokeDasharray={`${u * 0.5} ${u * 0.5}`}
          />
          {o.w > u * 14 && o.h > u * 4 && (
            <text
              x={o.x + o.w / 2}
              y={o.y + o.h / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={u * 1.5}
              fill="#78716c"
            >
              sobra {cm(o.w)} × {cm(o.h)}
            </text>
          )}
        </g>
      ))}

      {/* peças */}
      {plano.placed.map((p, i) => {
        const fonte = Math.min(u * 2.2, p.h * 0.32, p.w * 0.12);
        return (
          <g key={i}>
            <rect
              x={p.x}
              y={p.y}
              width={p.w}
              height={p.h}
              fill={corDaPeca(p.pid)}
              stroke="#44403c"
              strokeWidth={u * 0.2}
            />
            {fonte > u * 0.9 && (
              <text textAnchor="middle" fill="#1c1917" fontSize={fonte}>
                <tspan x={p.x + p.w / 2} y={p.y + p.h / 2 - fonte * 0.15} fontWeight="600">
                  {p.label}
                  {p.of > 1 ? ` ${p.n}/${p.of}` : ''}
                </tspan>
                <tspan x={p.x + p.w / 2} dy={fonte * 1.2}>
                  {cm(p.w)} × {cm(p.h)}
                  {p.rotated ? ' ↻' : ''}
                </tspan>
              </text>
            )}
          </g>
        );
      })}

      {/* medidas da chapa */}
      <text x={W / 2} y={-u * 0.35} textAnchor="middle" fontSize={u * 1.3} fill="#57534e">
        {cm(W)} cm
      </text>
      <text
        transform={`translate(${-u * 0.35} ${H / 2}) rotate(-90)`}
        textAnchor="middle"
        fontSize={u * 1.3}
        fill="#57534e"
      >
        {cm(H)} cm
      </text>
    </svg>
  );
}

// Gera uma cor pastel sempre igual para o mesmo identificador de peça.
function corDaPeca(id) {
  let h = 0;
  for (const letra of id) h = (h * 31 + letra.charCodeAt(0)) % 360;
  return `hsl(${h} 38% 78%)`;
}