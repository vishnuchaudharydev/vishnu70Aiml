const API = "https://universities.hipolabs.com/search?country=";

const form = document.getElementById("form");
const input = document.getElementById("country");
const go = document.getElementById("go");
const statusEl = document.getElementById("status");
const results = document.getElementById("results");
const heading = document.getElementById("heading");
const rows = document.getElementById("rows");
const filter = document.getElementById("filter");

let all = [];
let country = "";

function setStatus(msg, isError) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("error", !!isError);
}

function safeUrl(u) {
  try {
    const url = new URL(u);
    return /^https?:$/.test(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function render(list) {
  rows.textContent = "";

  for (const u of list) {
    const tr = document.createElement("tr");

    const name = document.createElement("td");
    name.className = "name";
    name.textContent = u.name;

    const web = document.createElement("td");
    const href = safeUrl((u.web_pages || [])[0]);
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = href.replace(/^https?:\/\//, "").replace(/\/$/, "");
      web.appendChild(a);
    } else {
      web.className = "none";
      web.textContent = "Not listed";
    }

    const st = document.createElement("td");
    const state = u["state-province"];
    if (state) {
      st.textContent = state;
    } else {
      st.className = "none";
      st.textContent = "Not listed";
    }

    tr.append(name, web, st);
    rows.appendChild(tr);
  }

  heading.textContent =
    list.length === all.length
      ? all.length + " universities in " + country
      : list.length + " of " + all.length + " universities in " + country;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (!query) return;

  go.disabled = true;
  results.hidden = true;
  filter.value = "";
  setStatus("Loading universities for " + query + "…");

  try {
    const res = await fetch(API + encodeURIComponent(query));
    if (!res.ok) throw new Error("Server responded with " + res.status);
    const data = await res.json();

    if (!data.length) {
      all = [];
      setStatus(
        "No universities found for “" + query + "”. Check the spelling and use the English country name, such as Germany instead of Deutschland.",
        true
      );
      return;
    }

    all = data.sort((a, b) => a.name.localeCompare(b.name));
    country = data[0].country || query;
    setStatus("");
    render(all);
    results.hidden = false;
  } catch (err) {
    setStatus("Couldn’t load the data. Check your internet connection and try again. (" + err.message + ")", true);
  } finally {
    go.disabled = false;
  }
});

filter.addEventListener("input", () => {
  const q = filter.value.trim().toLowerCase();
  render(
    all.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        (u["state-province"] || "").toLowerCase().includes(q)
    )
  );
});