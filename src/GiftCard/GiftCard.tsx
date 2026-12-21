import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import giftCardImg from "../assets/giftBox.webp";
import giftBanner from "../assets/giftBoxBanner.webp";
import GiftOptionSelector from "./components/GiftOptionSelector";
import GiftPersonalizationModal from "./components/GiftPersonalizationModal";
import { DIGITAL_VARIANT_BY_GIFT_OPTION, formatGiftPrice, GIFT_OPTION_LABEL_BY_OPTION, PRICE_BY_GIFT_OPTION, VARIANT_BY_GIFT_OPTION, type GiftOption } from "./constants/giftCardOptions";
import type { GiftProperties } from "./utils/giftShopify";
import { addCartItem } from "../Cart/utils/cartStorage";
import { buildCartDescription } from "../Cart/utils/cartItems";
import { ROUTES } from "../config/routes";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import "../styles/GiftCard.css";

function GiftCard() {
  const navigate = useNavigate();
  const groupName = useId();
  const modalTitleId = useId();
  const modalDescId = useId();

  const [selected, setSelected] = useState<GiftOption>("single");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [giftProps, setGiftProps] = useState<GiftProperties>({
    de: "",
    para: "",
    deliveryMethod: "physical",
    emailDestination: "buyer",
    recipientEmail: "",
  });

  const confirmBtnRef = useRef<HTMLButtonElement | null>(null);

  const closeModal = useCallback(() => setIsModalOpen(false), []);
  const openModal = useCallback(() => setIsModalOpen(true), []);

  const handleSelectOption = (option: GiftOption) => {
    setSelected(option);
    if (!DIGITAL_VARIANT_BY_GIFT_OPTION[option]) {
      setGiftProps((current) => ({
        ...current,
        deliveryMethod: "physical",
        emailDestination: "buyer",
        recipientEmail: "",
      }));
    }
  };

  const variantId = useMemo(() => VARIANT_BY_GIFT_OPTION[selected], [selected]);
  const digitalVariantId = DIGITAL_VARIANT_BY_GIFT_OPTION[selected];
  const isEmailAvailable = Boolean(digitalVariantId);
  const selectedLabel = useMemo(() => GIFT_OPTION_LABEL_BY_OPTION[selected], [selected]);

  const isDeFilled = useMemo(() => giftProps.de.trim().length > 0, [giftProps.de]);
  const isParaFilled = useMemo(() => giftProps.para.trim().length > 0, [giftProps.para]);
  const requiresRecipientEmail = giftProps.deliveryMethod === "email" && giftProps.emailDestination === "recipient";
  const recipientEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(giftProps.recipientEmail.trim());
  const isConfirmDisabled =
    isDeFilled !== isParaFilled ||
    (requiresRecipientEmail && !recipientEmailValid) ||
    (giftProps.deliveryMethod === "email" && !isEmailAvailable);

  useBodyScrollLock(isModalOpen, closeModal);

  useEffect(() => {
    if (!isModalOpen) return;
    confirmBtnRef.current?.focus();
  }, [isModalOpen]);

  const handleConfirm = () => {
    if (isConfirmDisabled) return;

    const selectedShopifyVariantId =
      giftProps.deliveryMethod === "email" ? digitalVariantId : String(variantId);
    if (!selectedShopifyVariantId) return;

    const details = [
      { label: "Opção", value: selectedLabel },
      { label: "De", value: giftProps.de.trim() || "Não preenchido" },
      { label: "Para", value: giftProps.para.trim() || "Não preenchido" },
      {
        label: "Entrega pretendida",
        value: giftProps.deliveryMethod === "email" ? "Envio por e-mail (manual, até 48 horas)" : "Entrega física ou levantamento",
      },
      ...(giftProps.deliveryMethod === "email"
        ? [
            {
              label: "Enviar voucher para",
              value: giftProps.emailDestination === "recipient" ? "Destinatário" : "Comprador (e-mail do checkout)",
            },
            ...(giftProps.emailDestination === "recipient"
              ? [{ label: "E-mail do destinatário", value: giftProps.recipientEmail.trim() }]
              : []),
          ]
        : []),
    ];

    addCartItem({
      source: "gift-card",
      name: "Cartão-presente Lips Lab",
      quantity: 1,
      unitPrice: PRICE_BY_GIFT_OPTION[selected],
      shopifyVariantId: selectedShopifyVariantId,
      details,
      description: buildCartDescription(details),
    });

    closeModal();
    navigate(ROUTES.cart);
  };

  return (
    <>
      <Navbar css={1} />

      <main id="main-content">
        <section className="gift-intro">
          <img src={giftCardImg} alt="Cartão-presente Lips Lab" loading="eager"  decoding="async" />

          <div>
            <h2>
              Cartão-presente <br />
              Lips Lab
            </h2>

            <p>
              {`O presente perfeito não se encontra, cria-se.

Oferece uma experiência Lips Lab e permite que a pessoa presenteada viva o momento único de criar o seu próprio batom ou gloss, exatamente como sempre imaginou.

Os cartões-presente só podem ser utilizados na nossa loja física em Lisboa.`}
            </p>

            <GiftOptionSelector
              groupName={groupName}
              selected={selected}
              selectedLabel={selectedLabel}
              onChange={handleSelectOption}
              onBuyClick={openModal}
            />
          </div>
        </section>

        <section className="gift-banner">
          <p>
            Há magia em criar algo que é só nosso...
            <br />
            Surpreende com uma experiência
            <br />
            única e memorável.
          </p>
          <img src={giftBanner} alt="Oferta de experiência Lips Lab" loading="lazy"  decoding="async" />
        </section>

        <section className="gift-terms">
          <div className="gift-terms__block">
            <h2 className="gift-terms__title">ENTREGA</h2>

            <p className="gift-terms__text">
              Caso selecione a opção de envio por e-mail, receberá o seu voucher digital no prazo máximo de 48 horas
              após a compra, podendo optar por recebê-lo ou enviá-lo diretamente ao destinatário do presente.
            </p>

            <p className="gift-terms__text">
              Não o encontra? Verifique a pasta de Spam/Lixo ou entre em contacto connosco através do e-mail
              lipslab.co@gmail.com.
            </p>

            <p className="gift-terms__text">
              As experiências sem caixa presente podem ser enviadas por e-mail. As experiências com caixa presente
              estão disponíveis para entrega física ou levantamento na loja.
            </p>

            <ul className="gift-terms__list">
              <li>Envio digital por e-mail (sem caixa presente): no prazo máximo de 48 horas, para si ou diretamente para quem deseja surpreender;</li>
              <li>Entrega física em casa: com portes de envio aplicados;</li>
              <li>Levantamento na nossa loja física: na Rua Amélia Rey Colaço, 14E — Lisboa.</li>
            </ul>
          </div>

          <div className="gift-terms__block">
            <h2 className="gift-terms__title">TERMOS DE UTILIZAÇÃO</h2>

            <p className="gift-terms__text">
              Os cartões-presente sem caixa presente podem ser adquiridos online e enviados por e-mail, no prazo máximo
              de 48 horas após a compra, para si ou diretamente para o destinatário que escolher, desde que este possua
              um endereço de e-mail válido.
            </p>

            <p className="gift-terms__text">
              Pode também optar por receber o cartão-presente em formato físico, através de entrega em casa (com portes
              de envio adicionais) ou levantamento na nossa loja física.
            </p>

            <div className="gift-terms__values">
              <p>Os cartões-presente estão disponíveis nos seguintes valores:</p>
              <p>CRIE O SEU BATOM OU GLOSS — {formatGiftPrice(PRICE_BY_GIFT_OPTION.single)}</p>
              <p>EXPERIÊNCIA + CAIXA PRESENTE — {formatGiftPrice(PRICE_BY_GIFT_OPTION.experienceGiftBox)}</p>
              <p>PACK 2 PRODUTOS — {formatGiftPrice(PRICE_BY_GIFT_OPTION.pack)}</p>
              <p>PACK 2 PRODUTOS + CAIXA PRESENTE — {formatGiftPrice(PRICE_BY_GIFT_OPTION.packGiftBox)}</p>
            </div>

            <p className="gift-terms__text">
              Na opção de envio digital, o cartão-presente será preparado e enviado manualmente por e-mail no prazo máximo
              de 48 horas após a compra. O cartão é válido para utilização na nossa loja física:
            </p>

            <div className="gift-terms__address">
              <p>Rua Amélia Rey Colaço, 14E</p>
              <p>1500-664 Lisboa, Portugal</p>
            </div>

            <p className="gift-terms__text">
              O cartão-presente é válido exclusivamente para o serviço selecionado no momento da compra e não pode ser
              utilizado para adquirir outros cartões-presente.
            </p>

            <p className="gift-terms__text">
              Os cartões-presente não são trocáveis nem reembolsáveis, total ou parcialmente, incluindo em situações de
              perda ou roubo. Não possuem valor monetário e não podem ser convertidos em dinheiro, exceto quando exigido
              por lei.
            </p>

            <p className="gift-terms__text">
              A Lips Lab reserva-se o direito de recusar o uso de um cartão-presente em casos de utilização fraudulenta,
              contestação de pagamento ou qualquer uso indevido. Cartões perdidos, danificados ou roubados não serão
              substituídos. Estes termos e condições podem ser atualizados periodicamente. A utilização do cartão-presente
              implica a aceitação da versão mais recente.
            </p>

            <p className="gift-terms__text">Para mais informações, contacte-nos através do e-mail: lipslab.co@gmail.com.</p>
          </div>
        </section>

        {isModalOpen && (
          <GiftPersonalizationModal
            titleId={modalTitleId}
            descriptionId={modalDescId}
            giftProps={giftProps}
            confirmBtnRef={confirmBtnRef}
            isConfirmDisabled={isConfirmDisabled}
            isEmailAvailable={isEmailAvailable}
            onChange={setGiftProps}
            onClose={closeModal}
            onConfirm={handleConfirm}
          />
        )}
      </main>
    </>
  );
}

export default GiftCard;
