(function (root, factory) {
  const data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.DSC_PRICES = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return {
    checked: "2026-12-06",
    currency: "INR",
    courier: 100,
    tokenCapacity: 5,
    gstRate: 18,
    tokenNote:
      "One Precision or mToken can store up to 5 certificates where the issuer and portal allow it. Confirm before sharing a token between different signers. Tokens and courier are not discounted.",
    bulkDiscounts: [
      {
        minQuantity: 2,
        maxQuantity: 5,
        percent: 10,
        label: "2–5 certificates",
      },
      {
        minQuantity: 6,
        maxQuantity: 10,
        percent: 15,
        label: "6–10 certificates",
      },
      {
        minQuantity: 11,
        maxQuantity: null,
        percent: 20,
        label: "11 or more certificates",
      },
    ],
    discountPercent(quantity) {
      const count = Math.max(1, Math.trunc(Number(quantity) || 1));
      const tier = this.bulkDiscounts.find(
        (item) =>
          count >= item.minQuantity &&
          (item.maxQuantity === null || count <= item.maxQuantity),
      );
      return tier?.percent ?? 0;
    },
    suggestedTokenQuantity(quantity) {
      const count = Math.max(1, Math.trunc(Number(quantity) || 1));
      return Math.max(1, Math.ceil(count / this.tokenCapacity));
    },
    providers: [
      { id: "SpeedSign", name: "SpeedSign" },
      { id: "PantaSign", name: "PantaSign" },
      { id: "Care4Sign", name: "Care4Sign" },
      { id: "ProDigiSign", name: "ProDigiSign" },
    ],
    products: [
      {
        id: "signing",
        name: "Class 3 signing",
        description: "For portals that ask only for signing.",
        providers: ["SpeedSign", "PantaSign", "Care4Sign", "ProDigiSign"],
        freeToken: false,
        prices: {
          SpeedSign: [850, 990, 1500],
          PantaSign: [850, 990, 1500],
          Care4Sign: [885, 991, 1487],
          ProDigiSign: [790, 890, 1335],
        },
      },
      {
        id: "combo",
        name: "Class 3 combo",
        description: "Signing and encryption, where the portal asks for both.",
        providers: ["SpeedSign", "PantaSign", "Care4Sign", "ProDigiSign"],
        // The free-token offer is limited to the 3-year combo.
        freeTokenValidities: [3],
        prices: {
          SpeedSign: [1700, 1980, 3000],
          PantaSign: [1700, 2000, 3000],
          Care4Sign: [1770, 1982, 2974],
          ProDigiSign: [1580, 1780, 2670],
        },
      },
      {
        id: "dgft",
        name: "DGFT certificate",
        description: "For an IEC holder's import-export filings.",
        providers: ["SpeedSign", "PantaSign", "Care4Sign", "ProDigiSign"],
        freeToken: false,
        prices: {
          SpeedSign: [1700, 1980, 3000],
          PantaSign: [1700, 2000, 3000],
          Care4Sign: [1770, 1888, 2832],
          ProDigiSign: [1580, 1780, 2670],
        },
      },
      {
        id: "foreign-signing",
        name: "Foreign individual DSC (signing)",
        description:
          "For a foreign national or foreign organisation signer who needs signing only.",
        providers: ["SpeedSign", "Care4Sign"],
        freeToken: true,
        prices: {
          SpeedSign: [3540, 4130, 6195],
          Care4Sign: [3540, 4366, 6549],
        },
      },
      {
        id: "foreign-combo",
        name: "Foreign individual DSC (signing + encryption)",
        description:
          "For a foreign national or foreign organisation signer where the portal asks for both signing and encryption.",
        providers: ["SpeedSign", "Care4Sign"],
        freeToken: true,
        prices: {
          SpeedSign: [7080, 8260, 12390],
          Care4Sign: [7080, 8732, 13098],
        },
      },
    ],
    productById(id) {
      return this.products.find((product) => product.id === id) ?? null;
    },
    allowedProviders(productId) {
      return (
        this.productById(productId)?.providers ??
        this.providers.map((provider) => provider.id)
      );
    },
    /**
     * Lowest published certificate price for one validity year. Token and
     * courier are separate, so this is the certificate-only figure shown as
     * the default when the visitor already has a compatible token.
     */
    lowestProvider(productId, validity = 1) {
      const product = this.productById(productId);
      if (!product) return null;
      const year = Math.max(1, Math.min(3, Math.trunc(Number(validity) || 1)));
      let best = null;
      for (const provider of product.providers) {
        const price = Number(product.prices?.[provider]?.[year - 1]);
        if (!Number.isFinite(price)) continue;
        if (!best || price < best.price) best = { provider, price };
      }
      return best?.provider ?? null;
    },
    /** The lowest certificate-only offer across the whole published catalog. */
    lowestOffer() {
      let best = null;
      for (const product of this.products) {
        for (const provider of product.providers) {
          const price = Number(product.prices?.[provider]?.[0]);
          if (!Number.isFinite(price)) continue;
          if (!best || price < best.price) {
            best = {
              product: product.id,
              provider,
              validity: 1,
              price,
            };
          }
        }
      }
      return best;
    },
    freeTokenValidities(productId) {
      const product = this.productById(productId);
      if (!product) return [];
      if (Array.isArray(product.freeTokenValidities)) {
        return product.freeTokenValidities.map(Number);
      }
      return product.freeToken === true ? [1, 2, 3] : [];
    },
    isFreeToken(productId, validity) {
      const validities = this.freeTokenValidities(productId);
      if (validity === undefined || validity === null || validity === "") {
        return validities.length > 0;
      }
      return validities.includes(Math.trunc(Number(validity)));
    },
    // A certificate earns at most one free token, and only for the number of
    // tokens actually selected. A second token on a one-certificate order, or
    // more tokens than certificates, is charged at the normal token price.
    freeTokenQuantity(productId, validity, certificateQuantity, tokenQuantity) {
      if (!this.isFreeToken(productId, validity)) return 0;
      const certificates = Math.max(
        1,
        Math.trunc(Number(certificateQuantity) || 1),
      );
      const tokens = Math.max(0, Math.trunc(Number(tokenQuantity) || 0));
      return Math.min(certificates, tokens);
    },
    // A token is what gets dispatched, so the courier charge follows the token
    // quantity: no token or an existing compatible token means nothing to ship.
    courierCharge(tokenId, tokenQuantity) {
      const quantity = Math.max(0, Math.trunc(Number(tokenQuantity) || 0));
      return tokenId === "own" || quantity === 0 ? 0 : this.courier;
    },
    /** GST is included in the published certificate prices. */
    taxableValue(inclusiveAmount) {
      const amount = Math.max(0, Number(inclusiveAmount) || 0);
      return Math.round(amount / (1 + this.gstRate / 100));
    },
    gstIncluded(inclusiveAmount) {
      const amount = Math.max(0, Number(inclusiveAmount) || 0);
      return amount - this.taxableValue(amount);
    },
    /**
     * One shared line calculation for the order builder, the cart and tests.
     * Certificate prices include GST; token and courier charges are separate.
     */
    quote(options = {}) {
      const product = this.productById(options.product);
      if (!product) return null;
      const provider = options.provider;
      const validity = Math.trunc(Number(options.validity) || 1);
      const unitPrice = Number(product.prices?.[provider]?.[validity - 1] || 0);
      const quantity = Math.max(
        1,
        Math.min(200, Math.trunc(Number(options.quantity) || 1)),
      );
      const token =
        this.tokens.find((item) => item.id === options.token) ?? this.tokens[0];
      const tokenQuantity = Math.max(
        0,
        Math.min(
          200,
          Math.trunc(
            Number(options.tokenQuantity ?? this.suggestedTokenQuantity(quantity)) ||
              0,
          ),
        ),
      );
      const certificateSubtotal = unitPrice * quantity;
      const discountPercent = this.discountPercent(quantity);
      const discount = Math.round(
        (certificateSubtotal * discountPercent) / 100,
      );
      const certificateAfterDiscount = certificateSubtotal - discount;
      const freeTokenQty = this.freeTokenQuantity(
        product.id,
        validity,
        quantity,
        tokenQuantity,
      );
      const paidTokenQty = Math.max(0, tokenQuantity - freeTokenQty);
      const tokenSubtotal = (Number(token?.price) || 0) * paidTokenQty;
      const courier = this.courierCharge(token?.id, tokenQuantity);
      const total = certificateAfterDiscount + tokenSubtotal + courier;
      return {
        product,
        productId: product.id,
        productName: product.name,
        provider,
        validity,
        unitPrice,
        quantity,
        token,
        tokenId: token?.id ?? "own",
        tokenName: token?.name ?? "",
        tokenQuantity,
        freeTokenQty,
        paidTokenQty,
        certificateSubtotal,
        discountPercent,
        discount,
        certificateAfterDiscount,
        gstIncluded: this.gstIncluded(certificateAfterDiscount),
        taxableValue: this.taxableValue(certificateAfterDiscount),
        tokenSubtotal,
        courier,
        total,
        bulk: discountPercent > 0,
      };
    },
    tokens: [
      {
        id: "precision",
        name: "Precision",
        price: 350,
        description: "Includes the bulk PDF signing utility at no extra charge.",
      },
      {
        id: "mtoken",
        name: "mToken",
        price: 350,
        description: "Standard token and driver.",
      },
      {
        id: "own",
        name: "I have my own token",
        price: 0,
        description: "Use a compatible token you already have.",
      },
    ],
  };
});
