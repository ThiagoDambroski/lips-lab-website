import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import Marquee from "react-fast-marquee";
import Navbar from "../Navbar/Navbar";
import { addCartItem } from "../Cart/utils/cartStorage";
import { buildCartDescription } from "../Cart/utils/cartItems";
import { ROUTES } from "../config/routes";
import { Quantity, StepNumber } from "./Controls";
import { symbols } from "./symbols";
import gloss from "./gloss.webp";
import lipstick from "./lipstick.webp";
import foundation from "./foundation.webp";
import "./flow.css";
import "./products.css";

const products = [
  { name: "Batom", price: 22, image: lipstick },
  { name: "Lip gloss", price: 19, image: gloss },
  { name: "Base", price: 65, image: foundation },
];
const firstDate = "2026-01-25";
const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Lisbon" }).format(new Date());

export default function ReorderPage() {
  const [step, setStep] = useState(1);
  const [reached, setReached] = useState(1);
  const [product, setProduct] = useState(products[0]);
  const [lot, setLot] = useState("");
  const [missing, setMissing] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [mode, setMode] = useState("");
  const [engraving, setEngraving] = useState({ text: "", symbol: "" });
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const isNew = mode === "Nova";
  const details = [
    { label: "Produto", value: product.name },
    ...(missing
      ? [
          { label: "Lote", value: "Sem número" },
          { label: "Registo em nome de", value: name.trim() },
          { label: "Data de criação", value: date.split("-").reverse().join("/") },
        ]
      : [{ label: "Lote", value: lot.padStart(4, "0") }]),
    {
      label: "Gravação",
      value:
        mode +
        " — " +
        ([engraving.text.trim(), engraving.symbol && "símbolo " + engraving.symbol]
          .filter(Boolean)
          .join(" + ") || "ver no registo"),
    },
    { label: "Quantidade", value: String(qty) },
    ...(notes.trim() ? [{ label: "Notas", value: notes.trim() }] : []),
  ];
  function go(next: number) {
    setError("");
    if (next > 1) {
      if (missing && (name.match(/\p{L}/gu)?.length ?? 0) < 3) {
        setStep(1);
        setError("O nome do registo deve ter pelo menos 3 letras.");
        document.getElementById("owner")?.focus();
        return;
      }
      if (
        missing
          ? !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < firstDate || date > today()
          : !/^\d{1,4}$/.test(lot)
      ) {
        setStep(1);
        setError(missing ? "Indica uma data entre 25/01/2026 e hoje." : "Indica um lote com 1 a 4 dígitos.");
        return;
      }
    }
    if (next > 2 && (!mode || (isNew && !engraving.text.trim() && !engraving.symbol) || !qty)) {
      setStep(2);
      setError(
        !mode
          ? "Escolhe o tipo de gravação."
          : !qty
            ? "Indica a quantidade."
            : "Escreve uma palavra ou escolhe um símbolo.",
      );
      return;
    }
    if (next === 4) {
      addCartItem({
        source: "products",
        name: "Recriação — " + product.name,
        unitPrice: product.price,
        quantity: qty,
        shopifyVariantId: null,
        selection: { kind: "reorder", product: product.name },
        details,
        description: buildCartDescription(details),
      });
    }
    setReached(Math.max(reached, next));
    setStep(next);
    requestAnimationFrame(() => {
      panel.current?.querySelector("h2")?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    });
  }
  return (
    <>
      <Navbar css={1} />
      <main id="main-content">
        <Marquee gradient={false} speed={100} pauseOnHover className="rolling-card" autoFill>
          FEITO POR TI, PARA TI &nbsp; ACABOU? RECRIAMOS &nbsp;
        </Marquee>
        <div className="lab-flow">
          <div className="topo">
            <h1>
              O teu produto acabou? <span>Nós recriamos.</span>
            </h1>
            <p>
              Guardamos a tua fórmula para que possas voltar a ter o teu produto favorito sempre que quiseres.
              Tratamos de tudo no nosso laboratório e enviamos diretamente para a tua casa!
            </p>
          </div>
          <div className="corpo">
            <div className="palco">
              <div className="prod on">
                <img
                  className={product.image === foundation ? "foundation" : undefined}
                  src={product.image}
                  alt={product.name}
                />
              </div>
              {!missing && lot && <span className="selo">LOTE {lot}</span>}
              {qty > 1 && <span className="qtd-selo">× {qty}</span>}
            </div>
            <div className="steps-panel" ref={panel}>
              {step < 4 && (
                <nav className="passos" aria-label="Passos do pedido">
                  {["Lote", "Embalagem", "Resumo"].map((title, i) => (
                    <button
                      type="button"
                      key={title}
                      aria-label={title}
                      disabled={i + 1 > reached}
                      aria-current={step === i + 1 ? "step" : undefined}
                      className={i + 1 < step ? "feito" : ""}
                      onClick={() => go(i + 1)}
                    >
                      <StepNumber number={i + 1} />
                    </button>
                  ))}
                </nav>
              )}
              <form
                className="cartao"
                onChange={() => setError("")}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step < 4) go(step + 1);
                }}
              >
                {step === 1 && (
                  <section>
                    <h2 tabIndex={-1}>
                      Criaste uma vez.
                      <br />
                      Podes ter para sempre.
                    </h2>
                    <p className="sub">Escolhe o produto e escreve o número de lote.</p>
                    <fieldset className="op reorder-products" aria-label="Produto">
                      {products.map((p) => (
                        <label key={p.name}>
                          <input
                            type="radio"
                            name="produto"
                            checked={product === p}
                            onChange={() => setProduct(p)}
                          />
                          <img
                            className={p.image === foundation ? "foundation" : undefined}
                            src={p.image}
                            alt=""
                          />
                          {p.name}
                          <span className="preco">{p.price}€</span>
                        </label>
                      ))}
                    </fieldset>
                    {!missing ? (
                      <div className="campo lot-field">
                        <label className="rot" htmlFor="lot">
                          Número de lote
                        </label>
                        <input
                          id="lot"
                          className="lote"
                          value={lot}
                          required
                          autoComplete="off"
                          inputMode="numeric"
                          pattern="[0-9]{1,4}"
                          placeholder="O teu lote"
                          onChange={(e) => {
                            if (/^\d{0,4}$/.test(e.target.value)) setLot(e.target.value);
                          }}
                        />
                        <details>
                          <summary>Não sabes onde está o número de lote?</summary>
                          <div className="lot-help">
                            <div aria-hidden="true">
                              <img
                                className={product.image === foundation ? "foundation" : undefined}
                                src={product.image}
                                alt=""
                              />
                              ↑
                            </div>
                            <p>
                              Vira a embalagem ao contrário. O número de lote está{" "}
                              <strong>por baixo, na base</strong> da embalagem.
                            </p>
                          </div>
                        </details>
                      </div>
                    ) : (
                      <>
                        <div className="campo">
                          <label className="rot" htmlFor="owner">
                            Em que nome ficou o registo?
                          </label>
                          <input
                            id="owner"
                            required
                            autoComplete="name"
                            placeholder="Nome e apelido"
                            aria-describedby="owner-hint"
                            value={name}
                            onChange={(e) => setName(e.target.value.normalize().replace(/[^\p{L} ]/gu, ""))}
                          />
                          <p className="dica" id="owner-hint">
                            Mínimo de 3 letras, sem contar os espaços.
                          </p>
                        </div>
                        <div className="campo">
                          <label className="rot" htmlFor="created">
                            Quando o criaste? (data aproximada)
                          </label>
                          <input
                            id="created"
                            type="date"
                            required
                            min={firstDate}
                            max={today()}
                            value={date}
                            onFocus={(e) => (e.currentTarget.max = today())}
                            onChange={(e) => setDate(e.target.value)}
                          />
                        </div>
                      </>
                    )}
                    <label className="chk meio">
                      <input
                        type="checkbox"
                        checked={missing}
                        onChange={(e) => setMissing(e.target.checked)}
                      />
                      Não encontro o número
                    </label>
                  </section>
                )}
                {step === 2 && (
                  <section>
                    <h2 tabIndex={-1}>Personaliza a embalagem</h2>
                    <p className="sub">A fórmula mantém-se. Escolhe a gravação.</p>
                    <fieldset className="op" aria-label="Gravação">
                      {["Manter", "Nova"].map((m) => (
                        <label key={m}>
                          <input
                            type="radio"
                            name="emb"
                            required
                            checked={mode === m}
                            onChange={() => {
                              setMode(m);
                              setEngraving({ text: "", symbol: "" });
                            }}
                          />
                          {m === "Nova" ? "Nova gravação" : "Manter a gravação"}
                        </label>
                      ))}
                    </fieldset>
                    {mode && (
                      <>
                        <div className="campo">
                          <label className="rot" htmlFor="engraving">
                            {isNew ? "Nome ou palavra" : "Qual era a gravação?"}
                          </label>
                          <input
                            id="engraving"
                            maxLength={isNew ? 7 : 24}
                            value={engraving.text}
                            onChange={(e) => setEngraving({ ...engraving, text: e.target.value })}
                          />
                          <p className="dica">
                            {isNew
                              ? "Máximo 7 caracteres."
                              : "Serve para confirmarmos com o teu registo. Se não te lembras, deixa em branco."}
                          </p>
                        </div>
                        <fieldset>
                          <legend>
                            {isNew ? "Escolhe um símbolo (opcional)" : "Tinha símbolo? (opcional)"}
                          </legend>
                          <div className="simb">
                            {symbols.map(([label, path]) => (
                              <button
                                type="button"
                                key={label}
                                aria-label={label}
                                title={label}
                                aria-pressed={engraving.symbol === label}
                                onClick={() => {
                                  setError("");
                                  setEngraving({
                                    ...engraving,
                                    symbol: engraving.symbol === label ? "" : label,
                                  });
                                }}
                              >
                                <svg viewBox="0 0 100 100" aria-hidden="true">
                                  <path fillRule="evenodd" d={path} />
                                </svg>
                              </button>
                            ))}
                          </div>
                        </fieldset>
                      </>
                    )}
                    <div className="linha">
                      <Quantity value={qty} onChange={setQty} max={10} />
                      <span className="preco">{product.price * qty}€</span>
                    </div>
                    <label className="rot" htmlFor="notes">
                      Notas (opcional)
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      maxLength={400}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </section>
                )}
                {step === 3 && (
                  <section>
                    <h2 tabIndex={-1}>Está tudo certo?</h2>
                    <p className="sub">A morada e o envio ficam para o checkout.</p>
                    <dl>
                      {details.map(({ label, value }, i) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                          <dd>
                            <button type="button" onClick={() => go(i < (missing ? 4 : 2) ? 1 : 2)}>
                              Editar
                            </button>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="total">
                      Total <strong>{product.price * qty}€</strong>
                    </p>
                  </section>
                )}
                {step === 4 ? (
                  <section className="fim">
                    <h2 tabIndex={-1}>Já está no carrinho!</h2>
                    <p>
                      {product.name} × {qty}, {product.price * qty}€
                    </p>
                    <div className="acoes">
                      <Link className="bt" to={ROUTES.cart}>
                        Ver carrinho
                      </Link>
                      <button
                        type="button"
                        className="bt sec"
                        onClick={() => {
                          setLot("");
                          setName("");
                          setDate("");
                          setMissing(false);
                          setMode("");
                          setNotes("");
                          setQty(1);
                          setEngraving({ text: "", symbol: "" });
                          setReached(1);
                          setStep(1);
                        }}
                      >
                        Recriar outro
                      </button>
                    </div>
                  </section>
                ) : (
                  <>
                    <p className="aviso" role="alert">
                      {error}
                    </p>
                    <div className="acoes">
                      {step > 1 && (
                        <button className="bt sec" type="button" onClick={() => go(step - 1)}>
                          Voltar
                        </button>
                      )}
                      <button type="submit" className="bt">
                        {step === 3 ? "Adicionar ao carrinho" : "Continuar"}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
