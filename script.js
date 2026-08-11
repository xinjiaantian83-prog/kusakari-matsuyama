// 公開前の連絡先変更は、この2項目だけ編集してください。
const CONTACT = {
  phone: "000-0000-0000",
  lineUrl: "https://line.me/R/ti/p/@example"
};

document.querySelectorAll(".js-phone-link").forEach((link) => {
  link.href = `tel:${CONTACT.phone.replace(/[^0-9+]/g, "")}`;
});

document.querySelectorAll(".js-phone-display").forEach((element) => {
  element.textContent = CONTACT.phone;
});

document.querySelectorAll(".js-line-link").forEach((link) => {
  link.href = CONTACT.lineUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.getElementById("year").textContent = new Date().getFullYear();
