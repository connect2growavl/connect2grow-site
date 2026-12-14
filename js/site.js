/* Connect to Grow site script */

/* Footer year */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});

/* Booking form: handled by Kit (ck.5.js, loaded on book.html). */

/* ---------- "Sound familiar?" picker ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var cards = document.querySelectorAll(".pain");
  if (!cards.length) return;
  var empty = document.querySelector(".pains-result [data-empty]");
  var picked = document.querySelector(".pains-picked");
  var headline = document.querySelector("[data-headline]");
  var diagnosis = document.querySelector("[data-diagnosis]");
  var nums = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  var themes = {
    ads: ["Ads and tracking", "Your ad numbers and your real sales aren't connected yet, so it's hard to know what's actually working."],
    message: ["Messaging", "People are paying attention, but your message isn't giving them a clear reason to buy yet."],
    email: ["Email", "Your follow-up isn't reaching people, so interest fades before they're ready to buy."],
    data: ["Data", "You're making calls without clear numbers, which makes your wins hard to repeat."],
    support: ["Support", "You need someone who can own the strategy, so you can stop carrying it all yourself."]
  };
  function lead(n) {
    if (n === 9) return "You picked all nine. You're carrying a lot, and the good news is that these share a few root causes.";
    if (n >= 6) return "You picked " + nums[n] + ". When this much feels off, it usually means the pieces haven't been connected yet. That's fixable.";
    if (n >= 3) return "You picked " + nums[n] + ". These problems tend to feed each other, so fixing one often helps the others.";
    return "You picked " + nums[n] + ". That's a good sign. A focused fix can make a real difference.";
  }
  function update() {
    var chosen = [], tally = {}, order = [];
    cards.forEach(function (c) {
      if (c.getAttribute("aria-pressed") !== "true") return;
      chosen.push(c.textContent.trim());
      var t = c.dataset.theme;
      if (!tally[t]) { tally[t] = 0; order.push(t); }
      tally[t]++;
    });
    empty.hidden = chosen.length > 0;
    picked.hidden = chosen.length === 0;
    if (!chosen.length) { try { localStorage.removeItem("c2g-pains"); } catch (e) {} return; }
    headline.textContent = lead(chosen.length);
    order.sort(function (a, b) { return tally[b] - tally[a]; });
    var top = order.slice(0, 3);
    diagnosis.innerHTML = "";
    var label = document.createElement("p");
    label.className = "diagnosis-label";
    label.textContent = top.length === 1 ? "What this usually points to:" : "What these usually point to:";
    diagnosis.appendChild(label);
    var ul = document.createElement("ul");
    top.forEach(function (t) {
      var li = document.createElement("li");
      var b = document.createElement("strong"); b.textContent = themes[t][0] + ":";
      li.appendChild(b);
      li.appendChild(document.createTextNode(" " + themes[t][1]));
      ul.appendChild(li);
    });
    diagnosis.appendChild(ul);
    try { localStorage.setItem("c2g-pains", JSON.stringify(chosen)); } catch (e) {}
  }
  cards.forEach(function (c) {
    c.addEventListener("click", function () {
      c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true");
      update();
    });
  });
  try { localStorage.removeItem("c2g-pains"); } catch (e) {}
});

/* Booking form: prefill with the picked problems */
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("message");
  if (!box || box.value) return;
  var chosen = [];
  try { chosen = JSON.parse(localStorage.getItem("c2g-pains") || "[]"); } catch (e) {}
  if (chosen.length) box.value = "These sounded like me:\n- " + chosen.join("\n- ") + "\n\n";
});

/* Phone-only toggles */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".menu-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      b.textContent = open ? "Hide the list" : (b.dataset.label || "See what's included");
      b.parentElement.classList.toggle("menu-open", open);
    });
  });
  var more = document.querySelector(".pains-more");
  if (more) more.addEventListener("click", function () {
    document.querySelector(".pains").classList.add("pains-all");
    more.hidden = true;
  });
});
