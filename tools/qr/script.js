const iconData = {
  github: svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="20" fill="#111820"/>
      <path fill="#fff" d="M50 18c-18 0-32.5 14.5-32.5 32.4 0 14.3 9.3 26.5 22.2 30.8 1.6.3 2.2-.7 2.2-1.6v-6.1c-9 2-10.9-3.8-10.9-3.8-1.5-3.7-3.6-4.7-3.6-4.7-2.9-2 .2-2 .2-2 3.2.2 4.9 3.3 4.9 3.3 2.9 4.9 7.5 3.5 9.3 2.7.3-2.1 1.1-3.5 2-4.3-7.2-.8-14.8-3.6-14.8-16 0-3.5 1.3-6.4 3.3-8.7-.3-.8-1.4-4.1.3-8.6 0 0 2.7-.9 8.9 3.3 2.6-.7 5.3-1.1 8.1-1.1s5.5.4 8.1 1.1c6.2-4.2 8.9-3.3 8.9-3.3 1.8 4.5.7 7.8.3 8.6 2.1 2.3 3.3 5.2 3.3 8.7 0 12.5-7.6 15.2-14.8 16 .1 1.2 2.1 3.6 2.1 7.3v10.8c0 .9.6 1.9 2.2 1.6 12.9-4.3 22.2-16.5 22.2-30.8C82.5 32.5 68 18 50 18z"/>
    </svg>`),
  arxiv: svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="20" fill="#b31b1b"/>
      <text x="50" y="56" fill="#fff" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" text-anchor="middle">arXiv</text>
      <path d="M23 67h54" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    </svg>`),
  link: svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="20" fill="#8b1e3f"/>
      <path d="M40 58 34 64a16 16 0 1 1-22-22l12-12a16 16 0 0 1 23 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 42 66 36a16 16 0 1 1 22 22L76 70a16 16 0 0 1-23 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      <path d="M38 62 62 38" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
    </svg>`),
  none: ""
};

const state = {
  selectedIcon: "github",
  customIcon: ""
};

const elements = {
  data: document.querySelector("#qr-data"),
  qr: document.querySelector("#qr"),
  status: document.querySelector("#status"),
  dotColor: document.querySelector("#dot-color"),
  accentColor: document.querySelector("#accent-color"),
  bgColor: document.querySelector("#bg-color"),
  dotStyle: document.querySelector("#dot-style"),
  cornerStyle: document.querySelector("#corner-style"),
  iconSize: document.querySelector("#icon-size"),
  iconUpload: document.querySelector("#icon-upload"),
  iconChoices: [...document.querySelectorAll(".icon-choice")],
  downloadPng: document.querySelector("#download-png"),
  downloadSvg: document.querySelector("#download-svg")
};

let qrCode = new QRCodeStyling(getOptions());
qrCode.append(elements.qr);

function svgDataUrl(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

function currentImage() {
  if (state.customIcon) return state.customIcon;
  return iconData[state.selectedIcon] || "";
}

function getOptions() {
  const image = currentImage();

  return {
    width: 900,
    height: 900,
    type: "svg",
    data: elements?.data?.value || "https://github.com/",
    image,
    margin: 34,
    qrOptions: {
      errorCorrectionLevel: "H"
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: image ? 10 : 0,
      imageSize: Number(elements?.iconSize?.value || 0.28),
      hideBackgroundDots: true
    },
    dotsOptions: {
      type: elements?.dotStyle?.value || "rounded",
      color: elements?.dotColor?.value || "#1f2933"
    },
    backgroundOptions: {
      color: elements?.bgColor?.value || "#ffffff"
    },
    cornersSquareOptions: {
      type: elements?.cornerStyle?.value || "extra-rounded",
      color: elements?.accentColor?.value || "#8b1e3f"
    },
    cornersDotOptions: {
      type: elements?.cornerStyle?.value === "square" ? "square" : "dot",
      color: elements?.accentColor?.value || "#8b1e3f"
    }
  };
}

function updateQr() {
  const value = elements.data.value.trim();

  if (!value) {
    elements.status.textContent = "Add URL";
    return;
  }

  elements.qr.replaceChildren();
  qrCode = new QRCodeStyling(getOptions());
  qrCode.append(elements.qr);
  elements.status.textContent = "Updated";
}

function setActiveIcon(name) {
  state.selectedIcon = name;
  state.customIcon = "";
  elements.iconUpload.value = "";

  elements.iconChoices.forEach((button) => {
    const isActive = button.dataset.icon === name;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateQr();
}

elements.iconChoices.forEach((button) => {
  button.addEventListener("click", () => setActiveIcon(button.dataset.icon));
});

[
  elements.data,
  elements.dotColor,
  elements.accentColor,
  elements.bgColor,
  elements.dotStyle,
  elements.cornerStyle,
  elements.iconSize
].forEach((control) => {
  control.addEventListener("input", updateQr);
  control.addEventListener("change", updateQr);
});

elements.iconUpload.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    state.customIcon = reader.result;
    elements.iconChoices.forEach((button) => {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    });
    updateQr();
  });
  reader.readAsDataURL(file);
});

elements.downloadPng.addEventListener("click", () => downloadQr("png"));

elements.downloadSvg.addEventListener("click", () => downloadQr("svg"));

async function downloadQr(extension) {
  updateQr();
  elements.status.textContent = "Preparing download";

  await nextFrame();

  const downloadQrCode = new QRCodeStyling(getOptions());
  downloadQrCode.download({ name: fileName(), extension });
  elements.status.textContent = "Downloaded";
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function fileName() {
  try {
    const url = new URL(elements.data.value);
    return `qr-${url.hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-")}`;
  } catch {
    return "personal-qr-code";
  }
}
