/*
 * One-click, on-demand price check.
 *
 * Deliberately never opens by itself. It uses the same prices.js catalog as the
 * order builder and cart, so a total shown here cannot drift from the price
 * page. The dialog is a convenience for visitors who already know their task.
 */
(function () {
  const catalog = () => globalThis.DSC_PRICES;
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  const whatsappNumber = "917388288022";
  const storeKey = "dscindia.quick.v2";

  const clamp = (value, min, max) =>
    Math.max(min, Math.min(max, Math.trunc(Number(value) || 0)));

  function readSaved() {
    try {
      const raw = globalThis.localStorage?.getItem(storeKey);
      const value = raw ? JSON.parse(raw) : null;
      return value && typeof value === "object" ? value : {};
    } catch {
      return {};
    }
  }

  function save(value) {
    try {
      globalThis.localStorage?.setItem(storeKey, JSON.stringify(value));
    } catch {
      // A blocked storage API must not break the dialog.
    }
  }

  function buildDialog() {
    const dialog = document.createElement("dialog");
    dialog.className = "quick-quote-dialog";
    dialog.id = "quick-quote-dialog";
    dialog.setAttribute("aria-labelledby", "quick-quote-title");
    dialog.innerHTML = `
      <div class="quick-quote-shell">
        <header class="quick-quote-head">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot"></span><span>Quick price · GST included</span></p>
            <h2 id="quick-quote-title">See the total before you apply</h2>
            <p>Pick the certificate, provider, validity and token. Nothing is sent until you choose WhatsApp or add it to the cart.</p>
          </div>
          <button class="quick-quote-close" type="button" data-quick-close aria-label="Close price calculator">×</button>
        </header>
        <form class="quick-quote-form" novalidate>
          <div class="quick-quote-grid">
            <label>Certificate
              <select data-quick-product></select>
            </label>
            <label>Provider
              <select data-quick-provider></select>
            </label>
            <label>Validity
              <select data-quick-validity>
                <option value="1" selected>1 year</option>
                <option value="2">2 years</option>
                <option value="3">3 years</option>
              </select>
            </label>
            <label>Token
              <select data-quick-token></select>
            </label>
            <label>Certificates
              <input type="number" inputmode="numeric" min="1" max="200" value="1" data-quick-quantity>
            </label>
            <label>Tokens
              <input type="number" inputmode="numeric" min="0" max="200" value="1" data-quick-token-quantity>
            </label>
          </div>
          <div class="quick-quote-total">
            <span>Estimated total</span>
            <strong data-quick-total>₹0</strong>
          </div>
          <ul class="price-breakdown" data-quick-breakdown></ul>
          <p class="price-calculator-note" data-quick-note></p>
          <div class="quick-quote-actions">
            <a class="button button-primary" href="#" data-quick-whatsapp target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
            <button class="button button-outline" type="button" data-quick-add>Add to cart</button>
            <a class="text-link" href="./order.html">Open the full order builder →</a>
          </div>
          <p class="quick-quote-privacy">No PAN, PIN, OTP or documents here. We confirm availability and the final amount on WhatsApp before payment.</p>
        </form>
      </div>`;
    document.body.append(dialog);
    return dialog;
  }

  function optionsFor(select, items, selected) {
    select.replaceChildren();
    for (const item of items) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.name;
      if (item.id === selected) option.selected = true;
      select.append(option);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = catalog();
    if (!data) return;

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "quick-quote-trigger";
    trigger.textContent = "Quick price";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "quick-quote-dialog");
    const headerActions = document.querySelector(".header-actions");
    if (headerActions) headerActions.append(trigger);
    else document.body.append(trigger);

    // A second trigger for the mobile menu, where header actions may be hidden.
    const mobileNav = document.querySelector(".mobile-menu nav");
    if (mobileNav) {
      const mobileTrigger = trigger.cloneNode(true);
      mobileTrigger.className = "quick-quote-trigger quick-quote-trigger-mobile";
      mobileNav.append(mobileTrigger);
      mobileTrigger.addEventListener("click", () => openDialog());
    }

    const dialog = buildDialog();
    const product = dialog.querySelector("[data-quick-product]");
    const provider = dialog.querySelector("[data-quick-provider]");
    const validity = dialog.querySelector("[data-quick-validity]");
    const token = dialog.querySelector("[data-quick-token]");
    const quantity = dialog.querySelector("[data-quick-quantity]");
    const tokenQuantity = dialog.querySelector("[data-quick-token-quantity]");
    const totalNode = dialog.querySelector("[data-quick-total]");
    const breakdown = dialog.querySelector("[data-quick-breakdown]");
    const note = dialog.querySelector("[data-quick-note]");
    const whatsapp = dialog.querySelector("[data-quick-whatsapp]");
    const addButton = dialog.querySelector("[data-quick-add]");
    const saved = readSaved();

    optionsFor(product, data.products, saved.product ?? "signing");
    optionsFor(
      token,
      data.tokens.map((item) => ({
        id: item.id,
        name:
          item.price > 0
            ? `${item.name} — ${currency.format(item.price)}`
            : item.name,
      })),
      saved.token ?? "own",
    );
    validity.value = String(clamp(saved.validity ?? 1, 1, 3));

    function syncProviders(preferred) {
      const allowed = data.allowedProviders(product.value);
      const previous = preferred ?? provider.value;
      const fallback =
        data.lowestProvider?.(product.value, validity.value) ?? allowed[0];
      optionsFor(
        provider,
        data.providers.filter((item) => allowed.includes(item.id)),
        allowed.includes(previous) ? previous : fallback,
      );
    }

    function syncTokenQuantity() {
      if (!quantity || !tokenQuantity) return;
      if (token.value === "own") {
        tokenQuantity.value = "0";
        tokenQuantity.disabled = true;
      } else {
        tokenQuantity.disabled = false;
        if (Number(tokenQuantity.value) < 1) {
          tokenQuantity.value = String(
            data.suggestedTokenQuantity(clamp(quantity.value, 1, 200)),
          );
        }
      }
    }

    function currentQuote() {
      return data.quote({
        product: product.value,
        provider: provider.value,
        validity: validity.value,
        token: token.value,
        quantity: quantity.value,
        tokenQuantity: tokenQuantity.value,
      });
    }

    function messageFor(quote) {
      const tokenText =
        quote.tokenId === "own"
          ? "own compatible token"
          : `${quote.tokenQuantity} × ${quote.tokenName} token${quote.freeTokenQty ? ` (${quote.freeTokenQty} free)` : ""}`;
      return `Hello, I would like a quote for ${quote.quantity} × ${quote.provider} ${quote.productName}, ${quote.validity}-year validity, ${tokenText}. Estimated total ${currency.format(quote.total)}. Please confirm availability and delivery.`;
    }

    function update() {
      if (!data.allowedProviders(product.value).includes(provider.value)) {
        syncProviders();
      }
      syncTokenQuantity();
      const quote = currentQuote();
      if (!quote) return;
      totalNode.textContent = currency.format(quote.total);
      breakdown.replaceChildren();
      const rows = [
        [
          `${quote.quantity} × ${quote.provider} ${quote.productName} (${quote.validity} year${quote.validity === 1 ? "" : "s"})`,
          currency.format(quote.certificateSubtotal),
        ],
      ];
      if (quote.discount > 0) {
        rows.push([
          `Bulk discount (${quote.discountPercent}%)`,
          `−${currency.format(quote.discount)}`,
        ]);
      }
      if (quote.tokenId === "own") {
        rows.push(["Own compatible token", "₹0"]);
      } else {
        if (quote.freeTokenQty > 0) {
          rows.push([
            `${quote.freeTokenQty} × ${quote.tokenName} token (free offer)`,
            "Free",
          ]);
        }
        if (quote.paidTokenQty > 0) {
          rows.push([
            `${quote.paidTokenQty} × ${quote.tokenName} token`,
            currency.format(quote.tokenSubtotal),
          ]);
        }
        rows.push([
          quote.courier > 0 ? "Courier, all India" : "Courier",
          quote.courier > 0 ? currency.format(quote.courier) : "Not needed",
        ]);
      }
      rows.push([
        "GST included in the certificate price",
        currency.format(quote.gstIncluded),
      ]);
      for (const [label, value] of rows) {
        const li = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = label;
        const amount = document.createElement("span");
        amount.textContent = value;
        li.append(name, amount);
        breakdown.append(li);
      }
      note.textContent = `Certificate price includes GST. ${quote.bulk ? `${quote.discountPercent}% bulk discount applies to the certificate subtotal only. ` : ""}Token and courier are separate. One token can store up to ${data.tokenCapacity} certificates where the issuer and portal allow it.`;
      whatsapp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageFor(quote))}`;
      save({
        product: product.value,
        provider: provider.value,
        validity: validity.value,
        token: token.value,
        quantity: quantity.value,
        tokenQuantity: tokenQuantity.value,
      });
    }

    function openDialog() {
      if (typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      globalThis.setTimeout(() => product.focus(), 30);
    }

    trigger.addEventListener("click", openDialog);
    dialog.querySelector("[data-quick-close]").addEventListener("click", () => {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
      }
    });
    product.addEventListener("change", () => {
      syncProviders();
      update();
    });
    for (const node of [provider, validity, token, quantity, tokenQuantity]) {
      node.addEventListener("change", update);
      node.addEventListener("input", update);
    }
    quantity.addEventListener("change", () => {
      quantity.value = String(clamp(quantity.value, 1, 200));
      update();
    });
    tokenQuantity.addEventListener("change", () => {
      tokenQuantity.value = String(clamp(tokenQuantity.value, 0, 200));
      update();
    });
    addButton.addEventListener("click", () => {
      const quote = currentQuote();
      if (!quote || !globalThis.DSC_CART) return;
      globalThis.DSC_CART.add({
        product: product.value,
        provider: provider.value,
        validity: validity.value,
        token: token.value,
        quantity: quantity.value,
        tokenQuantity: tokenQuantity.value,
      });
      addButton.textContent = "Added to cart ✓";
      globalThis.setTimeout(() => {
        addButton.textContent = "Add to cart";
      }, 2200);
    });
    dialog.addEventListener("close", () => {
      save({
        product: product.value,
        provider: provider.value,
        validity: validity.value,
        token: token.value,
        quantity: quantity.value,
        tokenQuantity: tokenQuantity.value,
      });
    });
    syncProviders(saved.provider);
    update();
  });
})();
