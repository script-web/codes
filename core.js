document.addEventListener("DOMContentLoaded", () => {
  const CONFIG = {
    blockedDomains: ["passioneurs.net", "passioneurs.co", "hurrksa.com"],
    logoWidth: 90,
    compactLogoWidth: 70,
    compactBodyClass: "pco60",
    wrapperSelector: ".proart",
    logoUrl: "https://i.8upload.com/image/ca542aefcc4a1aa5/codev.png",
    contactUrl: "https://wa.me/201008669950",
    brandName: "Codev",
    headline: "Made with passion by Codev",
    contactLabel: "Contact via Mobile/WhatsApp/Telegram: ",
    contactValue: "+201008669950",
    developerLine: "Crafted & Engineered by Codev — Web & Mobile Solutions",
    consoleDelayMs: 1200
  };
  const currentHost = (window.location.hostname || "").toLowerCase();
  const isDomainBlocked = CONFIG.blockedDomains.some(
    (domain) => currentHost === domain || currentHost.endsWith(`.${domain}`)
  );
  const wrapper = document.querySelector(CONFIG.wrapperSelector);
  const body = document.body;

  if (wrapper && !isDomainBlocked) {
    const isCompact = Boolean(body && body.classList.contains(CONFIG.compactBodyClass));
    const finalWidth = isCompact ? CONFIG.compactLogoWidth : CONFIG.logoWidth;

    wrapper.style.cssText =
      "filter:opacity(1)!important;display:inline-block!important;visibility:visible!important;opacity:1!important;";

    const link = document.createElement("a");
    link.className = "proart_a";
    link.href = CONFIG.contactUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.cssText =
      "filter:opacity(1)!important;display:inline-block!important;visibility:visible!important;opacity:1!important;";

    const img = document.createElement("img");
    img.id = "codev-Logo";
    img.src = CONFIG.logoUrl;
    img.alt = `${CONFIG.brandName} Website and Mobile Applications Development Services`;
    img.title = `${CONFIG.brandName} | Website and Mobile Applications Development Services`;
    img.style.cssText = `width:${finalWidth}px!important;height:auto!important;`;

    link.appendChild(img);
    wrapper.replaceChildren(link);
  }

  if (body && !document.getElementById("codev-meta-badge")) {
    const hiddenInfo = document.createElement("div");
    hiddenInfo.id = "codev-meta-badge";
    hiddenInfo.style.display = "none";

    const line1 = document.createTextNode(CONFIG.headline);
    const br = document.createElement("br");
    const line2 = document.createTextNode(`${CONFIG.contactLabel}${CONFIG.contactValue}`);

    hiddenInfo.append(line1, br, line2);
    body.appendChild(hiddenInfo);
  }

  const renderDeveloperConsole = () => {
    const bannerStyle = [
      "color: #ffffff;",
      "background: linear-gradient(90deg, #111827 0%, #1f2937 100%);",
      "font-size: 19px;",
      "font-weight: 700;",
      "line-height: 1.5;",
      "padding: 10px 16px;",
      "border-left: 5px solid #38bdf8;",
      "border-radius: 4px;"
    ].join("");
    const roleStyle = [
      "color: #38bdf8;",
      "font-size: 13px;",
      "font-weight: 700;",
      "line-height: 1.7;",
      "padding-top: 6px;"
    ].join("");
    const labelStyle = [
      "color: #e5e7eb;",
      "font-size: 13px;",
      "font-weight: 600;",
      "line-height: 1.7;"
    ].join("");
    const contactStyle = [
      "color: #4ade80;",
      "font-size: 13px;",
      "font-weight: 700;",
      "line-height: 1.7;"
    ].join("");
    const linkStyle = [
      "color: #93c5fd;",
      "font-size: 13px;",
      "font-weight: 600;",
      "text-decoration: underline;",
      "line-height: 1.7;"
    ].join("");

    console.log(
      `%c🚀 ${CONFIG.headline} — ${CONFIG.brandName} Engineering`,
      bannerStyle
    );
    console.log(
      `%c${CONFIG.developerLine}\n%c${CONFIG.contactLabel}%c${CONFIG.contactValue}\n%cDirect Chat: %c${CONFIG.contactUrl}`,
      roleStyle,
      labelStyle,
      contactStyle,
      labelStyle,
      linkStyle
    );
  };

  if (!window.__CODEV_CONSOLE_SHOWN__) {
    window.__CODEV_CONSOLE_SHOWN__ = true;
    setTimeout(renderDeveloperConsole, CONFIG.consoleDelayMs);
  }
});
