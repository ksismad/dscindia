(function (root, factory) {
  const data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.DSC_PRICES = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return {
    checked: "2026-12-06",
    currency: "INR",
    courier: 100,
    tokenNote: "Token is charged per certificate. Courier is charged once per order.",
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
        prices: {
          SpeedSign: [1700, 1980, 3000],
          PantaSign: [1700, 2000, 3000],
          Care4Sign: [1770, 1888, 2832],
          ProDigiSign: [1580, 1780, 2670],
        },
      },
    ],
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
