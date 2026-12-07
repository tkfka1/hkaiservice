// Polite screen-reader announcements through one shared live region.
let region;
export function announce(text) {
  if (!region) {
    region = document.createElement("div");
    region.className = "hk-visually-hidden";
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    document.body.append(region);
  }
  region.textContent = "";
  setTimeout(() => { region.textContent = text; }, 50);
}
