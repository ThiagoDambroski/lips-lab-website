export function StepNumber({ number }: { number: number }) {
  return (
    <svg className="num" viewBox="0 0 264 134" aria-hidden="true">
      <path d="M6 58C30 50 40 38 58 22C80 4 112 2 132 26C150 2 184 4 206 22C224 38 234 48 257 56C240 84 190 128 132 128C74 128 24 84 6 58Z" />
      <text x="132" y="88">
        {number}
      </text>
    </svg>
  );
}

export function Quantity({
  value,
  onChange,
  max,
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <div className="campo">
      <label className="rot" htmlFor="quantity">
        Quantidade
      </label>
      <div className="qt">
        <button type="button" aria-label="Menos um" disabled={value <= 1} onClick={() => onChange(value - 1)}>
          −
        </button>
        <input
          id="quantity"
          inputMode="numeric"
          pattern="[0-9]+"
          required
          value={value || ""}
          onChange={(e) => {
            const next = Number(e.target.value);
            if (/^\d*$/.test(e.target.value) && Number.isSafeInteger(next) && (!max || next <= max))
              onChange(next);
          }}
          onBlur={() => {
            if (!value) onChange(1);
          }}
        />
        <button
          type="button"
          aria-label="Mais um"
          disabled={value === max || value === Number.MAX_SAFE_INTEGER}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
