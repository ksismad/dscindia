/*
 * Local, privacy-first cart.
 *
 * Selections stay in this browser's localStorage. Nothing is sent anywhere
 * until the visitor chooses "Checkout on WhatsApp", which opens a prefilled
 * chat. No PAN, OTP, password or document is collected here.
 */
(function () {
  const STORAGE_KEY = "dscindia.cart.v1";
  const DRAFT_KEY = "dscindia.cart.draft.v1";
  const MAX_QUANTITY = 200;
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const whatsappNumber = "917388288022";

  const clamp = (value, min, max) =>
    Math.max(min, Math.min(max, Math.trunc(Number(value) || 0)));

  const catalog = () => globalThis.DSC_PRICES;

  const storage = {
    read(key, fallback) {
      try {
        const raw = globalThis.localStorage?.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    write(key, value) {
      try {
        globalThis.localStorage?.setItem(key, JSON.stringify(value));
      } catch {
        // Private browsing or a full store: keep the in-memory cart working.
      }
    },
    remove(key) {
      try {
        globalThis.localStorage?.removeItem(key);
      } catch {
        // Ignore storage failures.
      }
    },
  };

  const lineKey = (item) =>
    [item.product, item.provider, item.validity, item.token].join("|");

  function normalise(item) {
    if (!item || typeof item !== "object") return null;
    const product = catalog()?.productById(item.product);
    if (!product) return null;
    if (!product.prices?.[item.provider]) return null;
    const validity = clamp(item.validity, 1, 3);
    if (!product.prices[item.provider][validity - 1]) return null;
    const token = catalog()?.tokens?.find((entry) => entry.id === item.token);
    if (!token) return null;
    return {
      product: product.id,
      provider: item.provider,
      validity,
      token: token.id,
      quantity: clamp(item.quantity, 1, MAX_QUANTITY),
      tokenQuantity:
        token.id === "own"
          ? 0
          : clamp(item.tokenQuantity, 0, MAX_QUANTITY),
    };
  }

  function readCart() {
    const stored = storage.read(STORAGE_KEY, []);
    if (!Array.isArray(stored)) return [];
    const items = stored.map(normalise).filter(Boolean);
    // Collapse duplicate configurations left by an older version.
    const merged = new Map();
    for (const item of items) {
      const key = lineKey(item);
      const existing = merged.get(key);
      if (existing) {
        existing.quantity = clamp(
          existing.quantity + item.quantity,
          1,
          MAX_QUANTITY,
        );
        existing.tokenQuantity = clamp(
          existing.tokenQuantity + item.tokenQuantity,
          0,
          MAX_QUANTITY,
        );
      } else {
        merged.set(key, { ...item, id: key });
      }
    }
    return [...merged.values()];
  }

  let items = readCart();

  function persist() {
    storage.write(STORAGE_KEY, items);
    globalThis.dispatchEvent(new CustomEvent("dsc-cart-change"));
  }

  const cart = {
    items: () => items.map((item) => ({ ...item })),
    count: () =>
      items.reduce((total, item) => total + (Number(item.quantity) || 0), 0),
    add(selection) {
      const item = normalise({ ...selection, id: undefined });
      if (!item) return 0;
      const key = lineKey(item);
      const existing = items.find((entry) => lineKey(entry) === key);
      if (existing) {
        existing.quantity = clamp(
          existing.quantity + item.quantity,
          1,
          MAX_QUANTITY,
        );
        existing.tokenQuantity = clamp(
          existing.tokenQuantity + item.tokenQuantity,
          0,
          MAX_QUANTITY,
        );
      } else {
        items.push({ ...item, id: key });
      }
      persist();
      return cart.count();
    },
    update(id, patch) {
      const item = items.find((entry) => entry.id === id);
      if (!item) return;
      if (patch.quantity !== undefined) {
        item.quantity = clamp(patch.quantity, 1, MAX_QUANTITY);
      }
      if (patch.tokenQuantity !== undefined) {
        item.tokenQuantity =
          item.token === "own"
            ? 0
            : clamp(patch.tokenQuantity, 0, MAX_QUANTITY);
      }
      persist();
    },
    remove(id) {
      items = items.filter((entry) => entry.id !== id);
      persist();
    },
    clear() {
      items = [];
      storage.remove(STORAGE_KEY);
      globalThis.dispatchEvent(new CustomEvent("dsc-cart-change"));
    },
  };

  globalThis.DSC_CART = cart;

  function quoteFor(item) {
    return catalog()?.quote?.({
      product: item.product,
      provider: item.provider,
      validity: item.validity,
      token: item.token,
      quantity: item.quantity,
      tokenQuantity: item.tokenQuantity,
    });
  }

  function orderTotals() {
    const lines = items
      .map((item) => ({ item, quote: quoteFor(item) }))
      .filter((line) => line.quote);
    const certificate = lines.reduce(
      (sum, line) => sum + line.quote.certificateAfterDiscount,
      0,
    );
    const discount = lines.reduce((sum, line) => sum + line.quote.discount, 0);
    const tokens = lines.reduce((sum, line) => sum + line.quote.tokenSubtotal, 0);
    const gst = lines.reduce((sum, line) => sum + line.quote.gstIncluded, 0);
    const shipsToken = lines.some(
      (line) => line.quote.tokenId !== "own" && line.quote.tokenQuantity > 0,
    );
    const courier = shipsToken ? Number(catalog()?.courier ?? 100) : 0;
    return {
      lines,
      certificate,
      discount,
      tokens,
      gst,
      courier,
      total: certificate + tokens + courier,
      certificates: lines.reduce((sum, line) => sum + line.quote.quantity, 0),
    };
  }

  function formatLineTitle(item, quote) {
    return `${quote.quantity} × ${item.provider} ${quote.productName}`;
  }

  function tokenText(quote) {
    if (quote.tokenId === "own") return "Own compatible token";
    const parts = [`${quote.tokenName} token × ${quote.tokenQuantity}`];
    if (quote.freeTokenQty > 0) parts.push(`${quote.freeTokenQty} free`);
    if (quote.paidTokenQty > 0) parts.push(`${quote.paidTokenQty} paid`);
    return parts.join(" · ");
  }

  function checkoutMessage() {
    const totals = orderTotals();
    if (!totals.lines.length) return "";
    const draft = readDraft();
    const lines = totals.lines.map(({ item, quote }, index) => {
      const details = [
        `${quote.quantity} × ${item.provider} ${quote.productName}`,
        `${quote.validity}-year validity`,
        tokenText(quote),
      ];
      return `${index + 1}) ${details.join(" | ")} — ${currency.format(quote.certificateAfterDiscount + quote.tokenSubtotal)}`;
    });
    const extras = [];
    if (draft.name) extras.push(`Name: ${draft.name}`);
    if (draft.city) extras.push(`City: ${draft.city}`);
    if (draft.task) extras.push(`Portal or task: ${draft.task}`);
    if (draft.note) extras.push(`Notes: ${draft.note}`);
    const summary = [
      "Hello, I would like to order these Digital Signature Certificates:",
      ...lines,
      "",
      `Certificates: ${totals.certificates}`,
      totals.discount > 0
        ? `Bulk discount: −${currency.format(totals.discount)} (certificate price only)`
        : null,
      totals.tokens > 0
        ? `Tokens: ${currency.format(totals.tokens)}`
        : null,
      `Courier: ${totals.courier > 0 ? currency.format(totals.courier) : "not needed"}`,
      `Order total: ${currency.format(totals.total)}`,
      `GST included in the certificate price: ${currency.format(totals.gst)}`,
      ...(extras.length ? ["", ...extras] : []),
      "",
      "Please confirm availability, the final amount and delivery. I will share documents only after you confirm the process.",
    ].filter((line) => line !== null);
    return summary.join("\n");
  }

  function readDraft() {
    const draft = storage.read(DRAFT_KEY, {});
    if (!draft || typeof draft !== "object") return {};
    return {
      name: typeof draft.name === "string" ? draft.name.slice(0, 80) : "",
      city: typeof draft.city === "string" ? draft.city.slice(0, 80) : "",
      task: typeof draft.task === "string" ? draft.task.slice(0, 160) : "",
      note: typeof draft.note === "string" ? draft.note.slice(0, 300) : "",
    };
  }

  function saveDraft() {
    const draft = {};
    document.querySelectorAll("[data-cart-field]").forEach((field) => {
      draft[field.dataset.cartField] = field.value.trim();
    });
    storage.write(DRAFT_KEY, draft);
    return draft;
  }

  function whatsappUrl(message) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  /* ---------------------------- cart badge ---------------------------- */

  function renderBadge() {
    if (document.querySelector("[data-cart-page]")) return;
    let pill = document.querySelector("[data-cart-pill]");
    if (!pill) {
      pill = document.createElement("a");
      pill.className = "cart-pill";
      pill.href = "./cart.html";
      pill.dataset.cartPill = "";
      pill.setAttribute("aria-label", "Open your DSC cart");
      pill.innerHTML =
        '<span class="cart-pill-icon" aria-hidden="true">🛒</span><span data-cart-pill-label>Cart</span><span class="cart-pill-count" data-cart-pill-count>0</span>';
      document.body.append(pill);
    }
    const count = cart.count();
    const label = pill.querySelector("[data-cart-pill-label]");
    const badge = pill.querySelector("[data-cart-pill-count]");
    if (label) label.textContent = count === 1 ? "1 item" : `${count} items`;
    if (badge) badge.textContent = String(count);
    pill.hidden = count === 0;
  }

  /* ---------------------------- cart page ----------------------------- */

  function renderCartPage() {
    const root = document.querySelector("[data-cart-page]");
    if (!root) return;
    const totals = orderTotals();
    const empty = root.querySelector("[data-cart-empty]");
    const content = root.querySelector("[data-cart-content]");
    const linesNode = root.querySelector("[data-cart-lines]");
    const breakdown = root.querySelector("[data-cart-breakdown]");
    const totalNode = root.querySelector("[data-cart-total]");
    const countNode = root.querySelector("[data-cart-count]");
    const checkout = root.querySelector("[data-cart-whatsapp]");
    const clearButton = root.querySelector("[data-cart-clear]");
    const emptyState = totals.lines.length === 0;

    if (empty) empty.hidden = !emptyState;
    if (content) content.hidden = emptyState;
    if (countNode) {
      countNode.textContent = `${totals.certificates} certificate${totals.certificates === 1 ? "" : "s"}`;
    }
    if (linesNode) {
      linesNode.replaceChildren();
      for (const { item, quote } of totals.lines) {
        const article = document.createElement("article");
        article.className = "cart-line";
        article.dataset.cartLine = "";

        const main = document.createElement("div");
        main.className = "cart-line-main";
        const title = document.createElement("h2");
        title.textContent = formatLineTitle(item, quote);
        const meta = document.createElement("p");
        meta.className = "cart-line-meta";
        meta.textContent = `${quote.validity}-year validity · ${tokenText(quote)} · ${item.provider}`;
        const breakdownList = document.createElement("ul");
        breakdownList.className = "cart-line-breakdown";
        const rows = [
          [
            `Certificate subtotal (${quote.quantity} × ${currency.format(quote.unitPrice)})`,
            currency.format(quote.certificateSubtotal),
          ],
        ];
        if (quote.discount > 0) {
          rows.push([
            `Bulk discount (${quote.discountPercent}%)`,
            `−${currency.format(quote.discount)}`,
          ]);
        }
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
        rows.push(["GST included in the certificate price", currency.format(quote.gstIncluded)]);
        for (const [label, value] of rows) {
          const li = document.createElement("li");
          const name = document.createElement("span");
          name.textContent = label;
          const amount = document.createElement("span");
          amount.textContent = value;
          li.append(name, amount);
          breakdownList.append(li);
        }
        main.append(title, meta, breakdownList);

        const controls = document.createElement("div");
        controls.className = "cart-line-controls";
        const price = document.createElement("strong");
        price.className = "cart-line-price";
        price.textContent = currency.format(
          quote.certificateAfterDiscount + quote.tokenSubtotal,
        );

        const qtyLabel = document.createElement("label");
        qtyLabel.textContent = "Certificates";
        const qty = document.createElement("input");
        qty.type = "number";
        qty.min = "1";
        qty.max = String(MAX_QUANTITY);
        qty.inputMode = "numeric";
        qty.value = String(quote.quantity);
        qty.dataset.cartQty = "";
        qty.setAttribute("aria-label", `Certificates for ${quote.productName}`);
        qtyLabel.append(qty);

        const tokenLabel = document.createElement("label");
        tokenLabel.textContent = "Tokens";
        const tokenQty = document.createElement("input");
        tokenQty.type = "number";
        tokenQty.min = "0";
        tokenQty.max = String(MAX_QUANTITY);
        tokenQty.inputMode = "numeric";
        tokenQty.value = String(quote.tokenQuantity);
        tokenQty.dataset.cartTokenQty = "";
        tokenQty.disabled = quote.tokenId === "own";
        tokenQty.setAttribute(
          "aria-label",
          `USB tokens for ${quote.productName}`,
        );
        tokenLabel.append(tokenQty);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "cart-remove";
        remove.dataset.cartRemove = "";
        remove.textContent = "Remove";

        controls.append(price, qtyLabel, tokenLabel, remove);
        article.append(main, controls);
        article.dataset.cartId = item.id;
        linesNode.append(article);
      }
    }

    if (breakdown) {
      breakdown.replaceChildren();
      const rows = [
        ["Certificate subtotal", currency.format(totals.certificate + totals.discount)],
      ];
      if (totals.discount > 0) {
        rows.push(["Bulk discount", `−${currency.format(totals.discount)}`]);
      }
      if (totals.tokens > 0) {
        rows.push(["USB tokens", currency.format(totals.tokens)]);
      }
      rows.push([
        totals.courier > 0 ? "Courier (once per cart)" : "Courier",
        totals.courier > 0 ? currency.format(totals.courier) : "Not needed",
      ]);
      rows.push([
        "GST included in certificate prices",
        currency.format(totals.gst),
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
    }
    if (totalNode) totalNode.textContent = currency.format(totals.total);
    if (checkout) {
      const message = checkoutMessage();
      checkout.href = message ? whatsappUrl(message) : "#";
      checkout.classList.toggle("is-disabled", !message);
      checkout.setAttribute("aria-disabled", message ? "false" : "true");
      checkout.tabIndex = message ? 0 : -1;
    }
    if (clearButton) clearButton.hidden = emptyState;
  }

  function bindCartPage() {
    const root = document.querySelector("[data-cart-page]");
    if (!root) return;
    const draft = readDraft();
    for (const [name, value] of Object.entries(draft)) {
      const field = root.querySelector(`[data-cart-field="${name}"]`);
      if (field) field.value = value;
    }
    root.addEventListener("input", (event) => {
      if (event.target.matches("[data-cart-field]")) {
        saveDraft();
        renderCartPage();
      }
    });
    root.addEventListener("change", (event) => {
      const line = event.target.closest("[data-cart-line]");
      const id = line?.dataset.cartId;
      if (!id) return;
      if (event.target.matches("[data-cart-qty]")) {
        cart.update(id, { quantity: event.target.value });
        renderCartPage();
      }
      if (event.target.matches("[data-cart-token-qty]")) {
        cart.update(id, { tokenQuantity: event.target.value });
        renderCartPage();
      }
    });
    root.addEventListener("click", (event) => {
      if (event.target.matches("[data-cart-remove]")) {
        const line = event.target.closest("[data-cart-line]");
        if (line) {
          cart.remove(line.dataset.cartId);
          renderCartPage();
        }
      }
      if (event.target.matches("[data-cart-clear]")) {
        cart.clear();
        renderCartPage();
      }
    });
    renderCartPage();
  }

  /* ------------------------- add-to-cart buttons ---------------------- */

  function selectionFrom(form) {
    if (!form) return null;
    const value = (selector) => form.querySelector(selector)?.value;
    const checked = (selector) =>
      form.querySelector(`${selector}:checked:not(:disabled)`)?.value;
    const product = value("[data-price-product-select]") ?? checked("[data-order-product]");
    const provider = value("[data-price-provider]") ?? checked("[data-order-provider]");
    const validity = value("[data-price-validity]") ?? checked("[data-order-validity]");
    const token = value("[data-price-token]") ?? checked("[data-order-token]");
    const quantity = value("[data-price-quantity]") ?? "1";
    const tokenQuantity = value("[data-price-token-quantity]") ?? quantity;
    if (!product || !provider || !validity || !token) return null;
    return { product, provider, validity, token, quantity, tokenQuantity };
  }

  function bindAddButtons() {
    document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
      if (button.dataset.cartBound === "true") return;
      button.dataset.cartBound = "true";
      button.addEventListener("click", () => {
        const form =
          button.closest("[data-price-calculator]") ??
          document.querySelector("[data-price-calculator]");
        const selection = selectionFrom(form);
        if (!selection) {
          button.textContent = "Choose an option first";
          return;
        }
        const count = cart.add(selection);
        const original = button.dataset.addLabel || button.textContent;
        button.dataset.addLabel = original;
        button.textContent =
          count > 0 ? `Added to cart · ${count} item${count === 1 ? "" : "s"}` : original;
        button.classList.add("is-added");
        globalThis.setTimeout(() => {
          button.textContent = original;
          button.classList.remove("is-added");
        }, 2600);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindAddButtons();
    bindCartPage();
    renderBadge();
  });

  globalThis.addEventListener("dsc-cart-change", () => {
    renderBadge();
    if (document.querySelector("[data-cart-page]")) renderCartPage();
  });

  // Re-render the badge if the page is restored from the back/forward cache.
  globalThis.addEventListener("pageshow", renderBadge);
})();
