export const uid = () => Math.random().toString(36).slice(2, 9);
export const mm = (cm) => Math.round((Number(cm) || 0) * 10);
export const cm = (v) => (v / 10).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
export const m2 = (v) => (v / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2});
export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'});
export const pct = (v) => (v * 100).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';