const form = document.getElementById("form");
const result = document.getElementById("result");
const link = document.getElementById("link");
const copy = document.getElementById("copy");
const preview = document.getElementById("preview");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = new FormData(form);
  const to = fields.get("to").trim();
  const gift = fields.get("gift").trim();
  const from = fields.get("from").trim();

  const url = new URL("./", location.href);
  url.searchParams.set("to", to);
  url.searchParams.set("v", voucher.encode({ gift, from }));

  link.value = url.href;
  preview.href = url.href;
  copy.textContent = "Copy";
  result.hidden = false;
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(link.value);
  } catch {
    link.select();
    document.execCommand("copy");
  }
  copy.textContent = "Copied ✓";
});
