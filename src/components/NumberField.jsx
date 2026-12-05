export default function NumberField({ value, onChange, min = 0, step = 0.1, ...resto }) {
    return (
        <input
            type="number"
            inputMode="decimal"
            min={min}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
            {...resto}
        />
    
    );
}
