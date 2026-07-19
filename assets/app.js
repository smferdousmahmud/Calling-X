/*
 * app.js — shared helpers used by every page.
 *  - single `order` object in sessionStorage = source of truth
 *  - step guard: bounce back if earlier steps aren't done
 *  - progress bar renderer
 *  - small validation + formatting helpers
 */

const STORAGE_KEY = "callingx_order";
const DEMO_OTP = "123456";

const STEPS = [
  { page: "index.html", label: "Login" },
  { page: "verify.html", label: "Verify" },
  { page: "identity.html", label: "Identity" },
  { page: "numbers.html", label: "Number" },
  { page: "plans.html", label: "Plan" },
  { page: "checkout.html", label: "Payment" },
];

/* ---- order state -------------------------------------------------------- */
function getOrder() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveOrder(patch) {
  const next = Object.assign(getOrder(), patch);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

function clearOrder() {
  sessionStorage.removeItem(STORAGE_KEY);
}

/* ---- step guard --------------------------------------------------------- */
/*
 * Each step declares what must already be true. If not, send the user back to
 * the earliest unfinished step. Call guardStep(n) at the top of each page.
 */
function isStepDone(index, order) {
  switch (index) {
    case 0: // login
      return !!(order.name && order.phone && order.organisation);
    case 1: // otp verified
      return !!order.otpVerified;
    case 2: // identity
      return !!(order.nid && order.nidName);
    case 3: // number
      return !!order.number;
    case 4: // plan
      return !!order.planId;
    default:
      return false;
  }
}

function guardStep(currentStep) {
  const order = getOrder();
  for (let i = 0; i < currentStep; i++) {
    if (!isStepDone(i, order)) {
      window.location.replace(STEPS[i].page);
      return false;
    }
  }
  return true;
}

/* ---- progress bar ------------------------------------------------------- */
function renderProgress(currentStep) {
  const host = document.getElementById("progress");
  if (!host) return;
  const items = STEPS.map((s, i) => {
    let state = "upcoming";
    if (i < currentStep) state = "done";
    else if (i === currentStep) state = "current";
    return `
      <li class="progress__item progress__item--${state}">
        <span class="progress__dot">${i < currentStep ? "✓" : i + 1}</span>
        <span class="progress__label">${s.label}</span>
      </li>`;
  }).join("");
  host.innerHTML = `<ol class="progress">${items}</ol>
    <p class="progress__caption">Step ${currentStep + 1} of ${STEPS.length}</p>`;
}

/* ---- helpers ------------------------------------------------------------ */
function taka(amount) {
  return "৳" + Number(amount).toLocaleString("en-US");
}

// Bangladeshi mobile format: 11 digits starting with 01, 3rd digit 3-9.
function isValidBdPhone(value) {
  return /^01[3-9]\d{8}$/.test((value || "").trim());
}

// NID: old 10/13-digit or new 17-digit (smart card) formats.
function isValidNid(value) {
  const v = (value || "").replace(/\s/g, "");
  return /^(\d{10}|\d{13}|\d{17})$/.test(v);
}

function findPlan(id) {
  return PLANS.find((p) => p.id === id) || null;
}

// Show an inline error under a field; pass empty string to clear.
function setError(el, message) {
  if (!el) return;
  el.textContent = message || "";
  el.style.display = message ? "block" : "none";
}
