"use strict";

function hostOf(url) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function buildLogo(link) {
  const letter = element("span", "logo letter", link.name.charAt(0).toUpperCase());
  if (!link.icon) {
    return letter;
  }
  const box = element("span", "logo");
  const img = document.createElement("img");
  img.alt = "";
  img.src = `icons/${link.icon}`;
  img.addEventListener("error", () => box.replaceWith(letter));
  box.appendChild(img);
  return box;
}

function buildTile(link) {
  const tile = element("a", "tile");
  tile.href = link.url;
  tile.target = "_blank";
  tile.rel = "noopener noreferrer";
  const label = element("span", "label");
  label.append(element("span", "name", link.name), element("span", "host", hostOf(link.url)));
  tile.append(buildLogo(link), label);
  return tile;
}

function buildGroup(group) {
  const section = element("section", `c-${group.color}`);
  const grid = element("div", "grid");
  grid.append(...group.links.map(buildTile));
  section.append(element("h2", "", group.title), grid);
  return section;
}

document.getElementById("groups").append(...window.GROUPS.map(buildGroup));

const clock = document.getElementById("clock");
const date = document.getElementById("date");
const timeFormat = new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit" });
const dateFormat = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });

function tick() {
  const now = new Date();
  clock.textContent = timeFormat.format(now);
  date.textContent = dateFormat.format(now);
}
tick();
setInterval(tick, 1000);

const search = document.querySelector("form.search input");
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && event.target !== search) {
    event.preventDefault();
    search.focus();
  }
});
