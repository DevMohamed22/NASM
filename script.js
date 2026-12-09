const VALID_CODE = "1251666005";

const input = document.getElementById("certificateCode");
const scanButton = document.getElementById("scanButton");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");
const logo = document.getElementById("companyLogo");
const logoFrame = document.querySelector(".logo-frame");

logo.addEventListener("load", () => logoFrame.classList.add("has-image"));
logo.addEventListener("error", () => logoFrame.classList.remove("has-image"));

function scanCertificate() {
  const enteredCode = input.value.trim();
  errorMessage.textContent = "";
  result.hidden = true;

  if (!enteredCode) {
    errorMessage.textContent = "Please enter a certificate number first.";
    input.focus();
    return;
  }

  if (enteredCode === VALID_CODE) {
    result.hidden = false;
    window.setTimeout(() => result.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  } else {
    errorMessage.textContent = "No sample record was found for this certificate number.";
  }
}

scanButton.addEventListener("click", scanCertificate);
input.addEventListener("keydown", event => {
  if (event.key === "Enter") scanCertificate();
});
document.getElementById("year").textContent = new Date().getFullYear();
