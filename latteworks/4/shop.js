// الطلب: يحفظ في جهاز الزائر ويرسل كرسالة واتساب جاهزة
const Shop = (() => {
  const KEY = 'lw-cart', esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  let cart = {}, note = '';
  try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; for (const k in s.cart) if (ITEM[k.split('|')[0]] && s.cart[k] > 0) cart[k] = s.cart[k] | 0; note = s.note || ''; } catch {}
  const X = `<button class="x" aria-label="إغلاق"><svg viewBox="0 0 18 18"><path d="M3 3l12 12M15 3L3 15"/></svg></button>`;
  const split = k => { const [id, o = ''] = k.split('|'); return { m: ITEM[id], o, p: ITEM[id].p + (o.includes('حليب اللوز') ? 3 : 0) }; };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((a, [k, q]) => a + split(k).p * q, 0);
  const dock = document.createElement('button'); dock.className = 'dock'; dock.id = 'dock'; dock.hidden = true;
  const dlg = document.createElement('dialog'); dlg.className = 'sheet'; dlg.id = 'sheet';
  document.body.append(dock, dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.x')) dlg.close(); });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ cart, note })); } catch {} draw(); };
  const draw = () => {
    const n = count(); dock.hidden = !n;
    dock.innerHTML = `<span>طلبي <b>(${n})</b></span><b>${total()} ريال</b>`;
    dispatchEvent(new CustomEvent('cart', { detail: { n, total: total() } }));
  };
  function add(id, q = 1, o = '') { const k = id + (o ? '|' + o : ''); cart[k] = (cart[k] || 0) + q; if (cart[k] <= 0) delete cart[k]; save(); }
  function open(id) {
    const m = ITEM[id]; let q = 1;
    const opt = id !== 'latte' ? '' : `
      <fieldset><legend>نوع الحليب</legend>${['حليب عادي', 'حليب قليل الدسم', 'حليب اللوز', 'حليب خالي اللاكتوز'].map((t, i) => `<label class="o"><input type="radio" name="milk" id="milk${i}" value="${t}" ${i ? '' : 'checked'}><span>${t}${i === 2 ? ' +3' : ''}</span></label>`).join('')}</fieldset>
      <fieldset><legend>حرارة الحليب</legend>${['دافئ', 'حرارة مرتفعة'].map((t, i) => `<label class="o"><input type="radio" name="temp" id="temp${i}" value="${t}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}</fieldset>`;
    dlg.innerHTML = `${X}<div class="ph">${pic(m)}</div><div class="in">
      <div><h2>${m.ar}</h2><p class="en" lang="en">${m.en}</p></div>${m.d ? `<p>${m.d}</p>` : ''}${opt}
      <div class="row"><span class="price"></span><span class="step"><button data-s="1" aria-label="زيادة">+</button><b>1</b><button data-s="-1" aria-label="نقص">−</button></span></div>
      <button class="go" id="addgo">أضف للطلب</button>
      <p class="note">${m.k ? m.k + ' سعرة حرارية. ' : ''}<a href="${LINKS.old}" target="_blank" rel="noopener">مسببات الحساسية لكل صنف</a></p></div>`;
    const o = () => { const a = [...dlg.querySelectorAll('input:checked')].map(i => i.value); return a.join('، '); };
    const upd = () => { dlg.querySelector('.step b').textContent = q; dlg.querySelector('.price').textContent = (m.p + (o().includes('حليب اللوز') ? 3 : 0)) * q + ' ريال'; };
    dlg.onchange = upd; upd();
    dlg.querySelector('.step').onclick = e => { const s = +e.target.dataset?.s; if (s) { q = Math.max(1, Math.min(50, q + s)); upd(); } };
    dlg.querySelector('#addgo').onclick = () => { add(id, q, o()); dlg.close(); };
    if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
  }
  function message() {
    const who = Shop.name ? `الاسم على الكوب: ${Shop.name}\n` : '';
    return `السلام عليكم، أبغى أطلب من لاتيه وركس (ذا موف):\n${Object.entries(cart).map(([k, q]) => { const s = split(k); return `• ${q} × ${s.m.ar}${s.o ? ` (${s.o})` : ''}: ${s.p * q} ريال`; }).join('\n')}\n${who}${note ? `ملاحظة: ${note}\n` : ''}المجموع: ${total()} ريال`;
  }
  function show() {
    const keys = Object.keys(cart);
    dlg.onchange = null;
    dlg.innerHTML = `${X}<div class="in"><h2>طلبي</h2>${keys.length ? `<ul>${keys.map(k => { const s = split(k); return `<li><span>${s.m.ar}${s.o ? `<small>${esc(s.o)}</small>` : ''}</span><span class="step"><button data-k="${esc(k)}" data-s="1" aria-label="زيادة">+</button><b>${cart[k]}</b><button data-k="${esc(k)}" data-s="-1" aria-label="نقص">−</button></span><b>${s.p * cart[k]}</b></li>`; }).join('')}</ul>
      <label for="cartnote">ملاحظة للباريستا</label><textarea id="cartnote" rows="2" placeholder="بدون سكر، استلام الساعة 5">${esc(note)}</textarea>
      <div class="row"><span>المجموع</span><span class="price">${total()} ريال</span></div>
      <a class="go" id="send" target="_blank" rel="noopener">أرسل الطلب بالواتساب</a><p class="note">تنفتح لك محادثة لاتيه وركس والطلب مكتوب، راجعه وأرسله.</p>` : '<p>ما أضفت شيء إلى الآن. اختر من المنيو ويظهر هنا.</p>'}</div>`;
    const link = dlg.querySelector('#send'), href = () => { if (link) link.href = `https://wa.me/${LINKS.wa}?text=${encodeURIComponent(message())}`; }; href();
    const t = dlg.querySelector('#cartnote'); if (t) t.oninput = () => { note = t.value; href(); try { localStorage.setItem(KEY, JSON.stringify({ cart, note })); } catch {} };
    dlg.querySelectorAll('.step button').forEach(b => b.onclick = () => { const k = b.dataset.k; cart[k] += +b.dataset.s; if (cart[k] <= 0) delete cart[k]; save(); show(); });
    if (!dlg.open) dlg.showModal();
  }
  dock.onclick = show;
  document.addEventListener('click', e => { const o = e.target.closest('[data-open]'), a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); a.classList.remove('hit'); void a.offsetWidth; a.classList.add('hit'); } else if (o) open(o.dataset.open); });
  draw();
  return { add, open, show, sync: draw, name: '' };
})();
