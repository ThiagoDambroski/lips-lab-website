import { useMemo, useState, type Dispatch, type KeyboardEvent, type MouseEvent, type SetStateAction } from "react";
import type {
  AdditivesOptions,
  SmelltOptions,
} from "./Types";
import monthAditive from "../../assets/monthAditive.webp";
import InfoPanel from "./components/InfoPanel";
import { createInfoKey, TASTE_INFO, type InfoContent } from "./constants/tasteInfo";
import { useBodyScrollLock } from "./hooks/useBodyScrollLock";
import { additiveOptions, smellOptions } from "./data/builderOptions";


function InfoButton({ label, onClick }: { label: string; onClick: (event: MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <button type="button" className="abs-img taste-info-button" onClick={onClick} aria-label={label}>
      <span aria-hidden="true" className="taste-info-symbol">
        i
      </span>
    </button>
  );
}

type SmellAndAditiveProps = {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  smell: SmelltOptions;
  setSmell: Dispatch<SetStateAction<SmelltOptions>>;
  aditive: AdditivesOptions[];
  setAditive: Dispatch<SetStateAction<AdditivesOptions[]>>;
};

function SmellAndAditive({
  step,
  setStep,
  smell,
  setSmell,
  aditive,
  setAditive,
}: SmellAndAditiveProps) {
  const [infoKey, setInfoKey] = useState<string | null>(null);

  const openInfo = (key: string) => setInfoKey(key);
  const closeInfo = () => setInfoKey(null);

  const activeInfo: InfoContent | null = useMemo(() => {
    if (!infoKey) return null;

    return TASTE_INFO[infoKey] ?? null;
  }, [infoKey]);

  useBodyScrollLock(Boolean(infoKey));

  const nextStep = (nextStepValue: number) => {
    setStep(nextStepValue);
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const handleToggleAdditive = (additiveId: AdditivesOptions) => {
    setAditive((previousAdditives) => (previousAdditives.includes(additiveId) ? [] : [additiveId]));
  };

  const handleSetSmell = (id: SmelltOptions) => setSmell((previous) => previous === id ? "none" : id);

  const handleKeyboardSelect = (event: KeyboardEvent, action: () => void) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    action();
  };

  const openInfoFromClick = (event: MouseEvent, key: string) => {
    event.preventDefault();
    event.stopPropagation();
    openInfo(key);
  };

  return (
    <>
      {step === 4 && (
        <div className="create-batom-taste taste-section">
          <header className="supplier-aroma-header">
            <span className="title-button">ESCOLHE O AROMA</span>
            <p className="span-botom">Os aromas são usados para personalizar e intensificar o cheiro e o sabor dos produtos labiais personalizados.</p>
          </header>

          <div className="create-batom-taste__panel taste-container">
            <ul className="create-batom-taste__smell-list taste-options taste-options-smell">
              {smellOptions.map((option) => {
                const isActive = option.id === smell;
                const smellIcon = option.img;

                return (
                  <li
                    key={option.id}
                    className={`taste-card taste-card-smell ${isActive ? "taste-card-active" : ""}`}
                    onClick={() => handleSetSmell(option.id)}
                    onKeyDown={(event) => handleKeyboardSelect(event, () => handleSetSmell(option.id))}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    aria-label={`Selecionar aroma ${option.name}`}
                  >
                    <div
                      className="taste-card-icon-shell taste-smell-icon-shell"
                      style={{ backgroundColor: isActive ? "#c41123" : "" }}
                    >
                      {smellIcon && (
                        <img
                          src={smellIcon}
                          alt=""
                          className="taste-icon taste-smell-icon"
                          draggable={false}
                          aria-hidden="true" decoding="async" loading="lazy" />
                      )}

                      <InfoButton
                        label={`Ver informação sobre ${option.name}`}
                        onClick={(event) => openInfoFromClick(event, createInfoKey("smell", option.id))}
                      />
                    </div>

                    <p>{option.name}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="create-batom-taste__actions aditive-button-container">
            <button type="button" className="continue-button" onClick={() => nextStep(5)}>
              continuar
            </button>
          </div>
        </div>
      )}

      {step === 5 && (
        <section className="create-batom-additives adtive-section">
          <img src={monthAditive} alt="Lábios vermelhos com mensagem sobre aditivos especiais." className="create-batom-additives__image adtive-hero-image" loading="lazy" decoding="async" />

          <div className="create-batom-additives__content adtive-container">
            <span className="title-button">escolhe o aditivo</span>

            <ul>
              {additiveOptions.map((option) => {
                const isActive = aditive.includes(option.id);

                return (
                  <li
                    key={option.id}
                    style={{ backgroundColor: isActive ? "#c41123" : "" }}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      handleToggleAdditive(option.id);
                    }}
                    onKeyDown={(event) => handleKeyboardSelect(event, () => handleToggleAdditive(option.id))}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    aria-label={`Selecionar aditivo ${option.name}`}
                  >
                    <img src={option.img} alt="" decoding="async" loading="lazy" aria-hidden="true" />
                    <p>{option.name}</p>
                    <span className="supplier-additive-description">{option.description}</span>

                    <InfoButton
                      label={`Ver informação sobre ${option.name}`}
                      onClick={(event) => openInfoFromClick(event, createInfoKey("additive", option.id))}
                    />
                  </li>
                );
              })}
            </ul>

            <button type="button" onClick={() => nextStep(6)}>
              Continuar
            </button>
          </div>
        </section>
      )}

      {activeInfo && <InfoPanel info={activeInfo} onClose={closeInfo} />}
    </>
  );
}

export default SmellAndAditive;
