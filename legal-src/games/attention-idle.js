// Attention Is All You Idle: what the game does, as far as its terms and privacy policy are concerned.
// The shared paragraphs in legal-src/library/<lang>.js read these facts; a paragraph whose
// feature is off is left out. Change a fact here and every language follows.
//
// `version` is the consent version: raise it (and `effective`) for any material change, and the
// game asks every player to agree again. Never lower it.
// Not released yet: `draft` stays true and `effective` stays "" until the release date is set; the
// pages then show `effectiveText` in place of a date. No home page card until the store listing is public.
module.exports = {
  id: "attention-idle",
  order: 4,
  version: 1,
  effective: "",
  effectiveText: { ko: "출시일과 같음(미정)", en: "Same as the release date (to be announced)" },
  draft: true,
  // The game's own UI languages; every one gets both documents. Korean is the original.
  languages: ["ko", "en"],
  name: { default: "Attention Is All You Idle" },
  about: {
    ko: "인공지능 신경망을 퍼셉트론에서 LLM까지 키우는 AI 연구실 방치형 게임",
    en: "an AI lab idle game where you grow a neural network from a perceptron to an LLM"
  },
  currencies: { ko: "게임 안 재화와 인용수", en: "in-game currency and citations" },
  // Replace the library's Minesweeku sentences (refills, coins, board cosmetics).
  currencyEarn: {
    ko: "연구실의 생산, 논문 발표, 출석과 미션, 보상형 광고 시청 등 게임 안의 활동으로 무상으로 얻습니다.",
    en: "are earned free of charge through in-game activities such as lab production, publishing papers, attendance and missions, or watching rewarded ads."
  },
  cosmeticsNote: {
    ko: "연구실 로봇의 스킨은 논문 발표와 출석 같은 진행에 따라 해금되거나 일부 유료 상품에 함께 들어 있습니다. 스킨은 모습만 바꾸며, 현금 가치가 없고 다른 사람에게 넘길 수 없습니다. 진행으로 얻은 스킨은 환불 대상이 아니며, 유료 상품에 든 스킨은 \"유료 상품\" 조항을 따릅니다.",
    en: "Skins for the lab robots unlock with progress such as publishing papers and attendance, or come with some paid items. Skins only change appearance, have no cash value and cannot be transferred to anyone else. Skins unlocked by progress cannot be refunded; skins that come with a paid item follow \"Paid items\"."
  },
  features: {
    paid: false,           // price of the app itself
    account: false,        // sign-in / accounts
    localOnly: true,       // all game data stays on the device; no developer server
    offline: true,         // playable without a connection
    currency: true,        // free in-game currencies (names above)
    iap: true,             // in-app purchases through Google Play (lab pass, growth passes, 28-day grant, GPU tickets; game GDD 6.3)
    ads: true,             // Google AdMob + UMP
    rewardedOnly: true,    // opt-in rewarded ads only: no banner, no full-screen ads
    nickname: false,       // player-chosen nickname
    notifications: true,   // optional local notifications
    vibrate: false,        // haptic feedback permission
    banner: false,         // banner ads
    ump: true,             // Google UMP consent form (EEA/UK/CH, US states)
    adsChoice: true,       // in-game personalized-ads choice (terms screen, Documents menu), as in Minesweeku
    inGameConsent: true,   // players accept the terms in the game; changes ask again
    legalDownload: true,   // the game downloads these documents (needs the internet)
    adsDataConsent: false, // the ad SDK starts before the terms screen (UMP still gates ad requests)
    saveTransfer: false,   // no backup export/import or data reset menu
    cosmetics: true,       // robot skins unlocked by progress or included in paid items
    share: true,           // paper cover image via the Android share sheet (game #170)
    shareImageOnly: true,  // no friend invite and no share reward
    inAppUpdate: false,    // Google Play in-app updates
    legalHost: true,       // the document download reaches GitHub Pages, which keeps access logs
    timeCheck: true        // reads the website's time on launch and return (against clock changes)
  }
};
