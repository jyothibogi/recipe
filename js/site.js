// CHANGE YOUR WEBSITE NAME AND YOUR NAME HERE
const BRAND = "Your Brand Name", AUTHOR = "Your Name";

// MENU: [file, label]. The first six show in the bar, the rest under "More".
const PAGES = [['index.html','Home'],['recipes.html','Recipes'],['recipe.html','Featured Recipe'],['collections.html','Seasonal'],['guides.html','Guides'],['plans.html','Meal Plans'],['box.html','Recipe Box'],['shop.html','Shop'],['about.html','About'],['contact.html','Contact']];

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const params = new URLSearchParams(location.search);
const byId = id => RECIPES.find(r => r.id === id.trim());
const time = r => r.prep + r.cook;
const diets = r => time(r) <= 30 ? [...r.diet, 'Quick 30-Min'] : r.diet;
const url = r => `recipe.html?id=${r.id}`;
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.box || '[]')); } catch (e) {}

const saveBtn = (r, cls = 'save', off = 'Save', on = 'Saved') =>
  `<button class="${cls} ${saved.has(r.id) ? 'on' : ''}" data-save="${r.id}" data-off="${off}" data-on="${on}">${saved.has(r.id) ? on : off}</button>`;
const card = r => !r ? '' : `<article class="card"><a href="${url(r)}"><img loading="lazy" src="${r.image}" alt="${r.name}"><p class="tag">${r.meal} / ${r.diet[2] || r.diet[0] || ''}</p><h3>${r.name}</h3><p class="time">${time(r)} MIN.</p></a>${saveBtn(r)}</article>`;
const grid = list => `<div class="grid">${list.map(card).join('')}</div>`;

// Header and footer are written once here and appear on every page
const here = PAGES[['home','recipes','recipe','collections','guides','plans','box','shop','about','contact'].indexOf(document.body.dataset.page)][0];
const nav = ([f, n]) => `<a href="${f}" class="${f === here ? 'on' : ''}">${n}</a>`;
$('#header').innerHTML = `<div class="wrap top"><div><button id="burger">MENU</button><form action="recipes.html" id="search"><input name="q" type="search" placeholder="Search an ingredient" aria-label="Search recipes"></form></div><a class="logo" href="index.html" data-brand></a><div><a class="btn sub" href="contact.html">Subscribe</a></div></div><nav aria-label="Main">${PAGES.slice(0,6).map(nav).join('')}<details><summary>More</summary><div>${PAGES.slice(6).map(nav).join('')}</div></details></nav>`;

const column = (title, ids) => `<div><h3>${title}</h3>${ids.map(byId).filter(Boolean).map(r => `<a href="${url(r)}">${r.name}</a>`).join('')}</div>`;
const ids = RECIPES.map(r => r.id);
$('#footer').innerHTML = `<div class="wrap"><div class="grid g4">${column('Top Recipes', ids.slice(0,4))}${column('Cooking With Vegetables', ids.slice(4,8))}${column('Plant-Based Basics', ids.slice(8,12))}<div><h3>Quick Links</h3>${PAGES.map(([f,n]) => `<a href="${f}">${n}</a>`).join('')}</div></div><p class="center time" style="margin-top:34px">© 2026 <span data-brand></span></p></div>`;

// Fill the recipe placeholders written in the HTML pages
$$('[data-recipes]').forEach(el => el.innerHTML = el.dataset.recipes.split(',').map(byId).map(card).join(''));
$$('[data-card]').forEach(el => el.innerHTML = card(byId(el.dataset.card)));
$$('[data-strip]').forEach(el => el.innerHTML = RECIPES.slice(0,8).map(r => `<img loading="lazy" src="${r.image}" alt="${r.name}">`).join(''));
$$('[data-grocery]').forEach(el => el.innerHTML = el.dataset.grocery.split(',').map(byId).filter(Boolean).map(r => `<p class="tag" style="margin-top:14px">${r.name}</p><p>${r.ingredients.join(', ')}</p>`).join(''));

// Single recipe page
if ($('#recipe')) {
  const r = byId(params.get('id') || '') || RECIPES[0];
  document.title = r.name;
  $('#recipe').innerHTML = `<article class="wrap narrow" style="padding-top:40px;padding-bottom:40px"><p class="tag">${r.meal} / ${diets(r).join(' / ')}</p><h1>${r.name}</h1><p class="time">PREP ${r.prep} MIN. | COOK ${r.cook} MIN. | SERVES ${r.servings}</p><p style="margin-top:14px"><a class="btn" href="#card">Jump to recipe</a> ${saveBtn(r, 'btn line', 'Save to Recipe Box', 'Saved to Recipe Box')}</p><img src="${r.image}" alt="${r.name}"><h2>Why you'll love it</h2><p>${r.story || 'Simple ingredients, clear steps and plenty of fresh flavor. Taste as you go.'}</p><div class="box" id="card"><h2>Ingredients</h2><div class="check">${r.ingredients.map(x => `<label><input type="checkbox"> <span>${x}</span></label>`).join('')}</div><h3 style="margin:22px 0 10px">Instructions</h3><ol>${r.steps.map(x => `<li>${x}</li>`).join('')}</ol><h3>Storage</h3><p>${r.storage}</p><p class="time">Check packaged ingredient labels for allergens and dietary suitability.</p></div></article><section class="cream"><div class="wrap"><div class="head"><h2>You might also like</h2></div>${grid(RECIPES.filter(x => x !== r).sort((a,b) => (b.meal === r.meal) - (a.meal === r.meal)).slice(0,3))}</div></section>`;
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({'@context':'https://schema.org','@type':'Recipe',name:r.name,image:r.image,author:{'@type':'Person',name:AUTHOR},prepTime:`PT${r.prep}M`,cookTime:`PT${r.cook}M`,recipeYield:`${r.servings} servings`,recipeIngredient:r.ingredients,recipeInstructions:r.steps.map(text => ({'@type':'HowToStep',text}))});
  document.head.append(ld);
}

// Recipe Box page
function drawBox() {
  const el = $('#box'), list = RECIPES.filter(r => saved.has(r.id));
  if (el) el.innerHTML = list.length ? grid(list) : '<h2>Your box is empty</h2><p>Tap Save on any recipe to keep it here.</p><p style="margin-top:16px"><a class="btn" href="recipes.html">Browse recipes</a></p>';
}
drawBox();

// Filters and search (Recipes page)
const F = { meal: params.get('meal') || '', diet: '', time: '' };
const query = (params.get('q') || '').toLowerCase();
function filter() {
  if (!$('#results')) return;
  const list = RECIPES.filter(r => (!F.meal || r.meal === F.meal) && (!F.diet || diets(r).includes(F.diet)) && (!F.time || time(r) <= +F.time) && (r.name + r.ingredients).toLowerCase().includes(query));
  $('#results').innerHTML = list.length ? grid(list) : '<p class="center">No recipes match. Clear a filter or try another ingredient.</p>';
  $$('[data-f]').forEach(b => b.classList.toggle('on', F[b.dataset.f] === b.dataset.v));
}
filter();
if (query) $('#search input').value = params.get('q');

$$('[data-brand]').forEach(el => el.textContent = BRAND);
$$('[data-author]').forEach(el => el.textContent = AUTHOR);
document.title = document.title.split(' | ')[0] + ' | ' + BRAND;

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset;
  if (d.save) {
    saved.has(d.save) ? saved.delete(d.save) : saved.add(d.save);
    try { localStorage.box = JSON.stringify([...saved]); } catch (x) {}
    $$(`[data-save="${d.save}"]`).forEach(b => { const on = saved.has(d.save); b.classList.toggle('on', on); b.textContent = on ? b.dataset.on : b.dataset.off; });
    drawBox();
  }
  if (d.f) { F[d.f] = F[d.f] === d.v ? '' : d.v; filter(); }
  if (d.list !== undefined) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([$('[data-grocery]').innerText]));
    a.download = 'grocery-list.txt'; a.click();
  }
  if (t.id === 'burger') $('nav').classList.toggle('open');
});
document.addEventListener('submit', e => {
  if (e.target.id === 'search') return;
  e.preventDefault();
  e.target.outerHTML = '<p class="box center" role="status">Thank you. This is a preview, so nothing was sent. Connect a form service before launch.</p>';
});
