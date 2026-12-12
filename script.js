const CONTACT = {
  name: "حمید ایمانی",
  first: "حمید",
  last: "ایمانی",
  title: "کارشناس و مشاور تخصصی تأییدیه آتش‌نشانی",
  org: "تأییدیه آتش‌نشانی و خدمات جامع ایمنی",
  note: "اخذ و تمدید تأییدیه آتش‌نشانی، طراحی اعلام و اطفاء حریق، تأمین و سرویس تجهیزات، مشاوره فضاهای ایمن — مطابق مبحث سوم مقررات ملی ساختمان",
  phones: ["+989121785745", "+989021785745"],
};

const saveBtn = document.getElementById("save");
const shareBtn = document.getElementById("share");

function vCardText() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:" + CONTACT.last + ";" + CONTACT.first + ";;;",
    "FN:" + CONTACT.name,
    "TITLE:" + CONTACT.title,
    "ORG:" + CONTACT.org,
    "NOTE:" + CONTACT.note,
  ];

  CONTACT.phones.forEach((phone) => {
    lines.push("TEL;TYPE=CELL:" + phone);
  });

  lines.push("END:VCARD");
  return lines.join("\r\n");
}

function downloadVCard() {
  const blob = new Blob([vCardText()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "hamid-imani.vcf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function shareCard() {
  const data = {
    title: CONTACT.name,
    text: CONTACT.name + " — " + CONTACT.org,
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(data);
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  const label = shareBtn.querySelector("span");

  try {
    await navigator.clipboard.writeText(data.text + "\n" + data.url);
    label.textContent = "لینک کپی شد";
    setTimeout(() => {
      label.textContent = "اشتراک‌گذاری";
    }, 1800);
  } catch (error) {
    /* کپی در دسترس نیست */
  }
}

if (saveBtn) saveBtn.addEventListener("click", downloadVCard);
if (shareBtn) shareBtn.addEventListener("click", shareCard);
