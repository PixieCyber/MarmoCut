import NumberField from './NumberField.jsx';

export default function ChapaForm({ config, onChange }) {
    return (
        <section>
            <h2>Chapa</h2>

            <label className="field wide">
                Material
                <input value={config.nome} onChange={(e) => onChange('nome', e.target.value)} />
            </label>

            <div className="row">
                <label classname="field">
                    Largura (cm)
                      <NumberField value={config.largura} onChange={(v) => onChange('largura', v)} />
        </label>
        <label className="field">
          Altura (cm)
          <NumberField value={config.altura} onChange={(v) => onChange('altura', v)} />
        </label>
      </div>

      <div className="row">
        <label className="field">
          Preço (R$/m²)
          <NumberField step={1} value={config.preco} onChange={(v) => onChange('preco', v)} />
        </label>
        <label className="field">
          Disco (cm)
          <NumberField value={config.disco} onChange={(v) => onChange('disco', v)} />
        </label>
        <label className="field">
          Refilo (cm)
          <NumberField value={config.refilo} onChange={(v) => onChange('refilo', v)} />
        </label>
      </div>
    </section>
  );
}