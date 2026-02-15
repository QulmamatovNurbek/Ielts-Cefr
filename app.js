// ═══════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════
const state = { page: "welcome", test_type: null, cs: 0, cq: 0, ans: {}, done: false };
const app = document.getElementById('app');

// ═══════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════
function secs() { return state.test_type === "ielts" ? IELTS : CEFR; }
function totalQ() { return secs().reduce((s, sec) => s + sec.questions.length, 0); }
function globalIdx() {
    const ss = secs(); let idx = 0;
    for (let i = 0; i < state.cs; i++) idx += ss[i].questions.length;
    return idx + state.cq;
}
function escHtml(t) {
    const d = document.createElement('div'); d.textContent = t; return d.innerHTML;
}
function nlToBr(t) { return escHtml(t).replace(/\n/g, '<br>'); }

function evalEssay(text, mw) {
    if (!text || !text.trim()) return 0;
    const w = text.trim().split(/\s+/), wc = w.length;
    const u = new Set(w.map(x => x.toLowerCase())).size;
    const ls = Math.min(wc / Math.max(mw, 1), 1);
    const vs = wc > 0 ? Math.min(u / Math.max(wc * 0.5, 1), 1) : 0;
    const sn = Math.max((text.match(/[.!?]/g) || []).length, 1);
    const cs = Math.min((wc / sn) / 15, 1);
    return Math.min(ls * 0.4 + vs * 0.3 + cs * 0.3, 1);
}

function calcIelts() {
    const scores = [];
    IELTS.forEach((sec, si) => {
        let c = 0; const t = sec.questions.length;
        sec.questions.forEach((q, qi) => {
            const ua = state.ans[`i_${si}_${qi}`] || "";
            if (q.t === "essay") c += evalEssay(ua, q.mw || 50);
            else if (q.t === "fill") c += (ua && q.a.toLowerCase().includes(ua.toLowerCase()) || ua && ua.toLowerCase().includes(q.a.toLowerCase())) ? 1 : 0;
            else c += (ua === q.a) ? 1 : 0;
        });
        const p = t > 0 ? c / t : 0;
        const b = Math.max(1, Math.min(9, Math.round(p * 9 * 2) / 2));
        scores.push({ n: sec.name, b: b, p: p });
    });
    const ov = Math.round(scores.reduce((s, x) => s + x.b, 0) / scores.length * 2) / 2;
    return { scores, ov };
}

function calcCefr() {
    const wm = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6, "A1-A2": 1.5, "B1-B2": 3.5, "C1-C2": 5.5 };
    const scores = []; let tw = 0, twt = 0;
    CEFR.forEach((sec, si) => {
        let c = 0; const t = sec.questions.length;
        sec.questions.forEach((q, qi) => {
            const ua = state.ans[`c_${si}_${qi}`] || "";
            const w = wm[q.lv || "B1"] || 3;
            let ok = false;
            if (q.t === "essay") {
                const s = evalEssay(ua, q.mw || 50); ok = s > 0.3; tw += s * w;
            } else if (q.t === "fill") {
                ok = !!(ua && ua.toLowerCase().includes(q.a.toLowerCase()));
                if (ok) tw += w;
            } else {
                ok = (ua === q.a);
                if (ok) tw += w;
            }
            twt += w;
            if (ok) c++;
        });
        const p = t > 0 ? c / t : 0;
        scores.push({ n: sec.name, p: p, c: c, t: t });
    });
    const r = twt > 0 ? tw / twt : 0;
    let lv = "A1";
    if (r >= 0.85) lv = "C2";
    else if (r >= 0.70) lv = "C1";
    else if (r >= 0.55) lv = "B2";
    else if (r >= 0.40) lv = "B1";
    else if (r >= 0.25) lv = "A2";
    return { scores, lv, r };
}

function motivation(tt, sc) {
    if (tt === "ielts") {
        if (sc >= 7.0) return "🏆 Zo'r natija! Siz ingliz tilini a'lo darajada bilasiz!";
        if (sc >= 5.5) return "💪 Yaxshi ish! Mustahkam poydevor bor. Lug'at va murakkab tuzilmalarga e'tibor bering.";
        return "📚 Yaxshi boshlang'ich! Muntazam mashq bilan ballingiz sezilarli oshadi.";
    } else {
        if (sc === "C1" || sc === "C2") return "🏆 Ajoyib! Siz yuqori darajada ingliz tilini bilasiz!";
        if (sc === "B1" || sc === "B2") return "💪 Barakalla! O'rta darjadasiz. Muntazam mashq bilan yanada olg'a boresiz.";
        return "📚 Poydevor quryapsiz! Kundalik lug'at va oddiy grammatikaga e'tibor bering.";
    }
}

function confetti() {
    const c = document.createElement('canvas');
    c.className = 'confetti'; document.body.appendChild(c);
    const ctx = c.getContext('2d');
    c.width = window.innerWidth; c.height = window.innerHeight;
    const pieces = [];
    const colors = ['#6366F1', '#A78BFA', '#818CF8', '#10B981', '#F59E0B', '#C4B5FD', '#3B82F6'];
    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * c.width, y: Math.random() * c.height - c.height,
            w: Math.random() * 10 + 5, h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 3, vy: Math.random() * 3 + 2,
            rot: Math.random() * 360, vr: (Math.random() - 0.5) * 10
        });
    }
    let frame = 0;
    function draw() {
        ctx.clearRect(0, 0, c.width, c.height);
        pieces.forEach(p => {
            p.x += p.vx; p.y += p.vy; p.rot += p.vr;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
            ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, 1 - frame / 120);
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
        });
        frame++;
        if (frame < 120) requestAnimationFrame(draw);
        else c.remove();
    }
    draw();
}

// ═══════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════
function renderWelcome() {
    app.innerHTML = `
    <h1 class="hero-title">🌐 IELTS & CEFR Darajangizni Aniqlang</h1>
    <p class="hero-sub">Professional til baholash platformasi — Ingliz tili bilim darajangizni aniqlang</p>
    <div class="welcome-center">
      <div class="glass-card" style="text-align:center;">
        <h3 style="color:var(--t1);margin-bottom:0.5rem;">LinguaLevel Pro ga xush kelibsiz! 🎓</h3>
        <p style="color:var(--t2);line-height:1.8;">
          Bizning professional baholash vositalarimiz yordamida ingliz tili bilimingizni sinab ko'ring.
          <strong style="color:var(--p2);">IELTS amaliy test</strong> yoki
          <strong style="color:var(--acc);">CEFR darajasini baholash</strong> ni tanlang.
        </p>
      </div>
    </div>
    <hr class="divider">
    <div class="grid-2">
      <div>
        <div class="glass-card">
          <h3 style="color:var(--t1);">📝 IELTS Amaliy Test</h3>
          <p style="color:var(--t2);">Listening, Reading, Writing va Speaking bo'limlarini qamrab oluvchi to'liq amaliy test. 1.0 dan 9.0 gacha band ball oling.</p>
          <p style="color:var(--p2);font-size:0.85rem;font-weight:600;">⏱ ~30 daqiqa • 32 ta savol • 4 bo'lim</p>
        </div>
        <button class="btn" id="btn-ielts">🚀 IELTS Testni Boshlash</button>
      </div>
      <div>
        <div class="glass-card">
          <h3 style="color:var(--t1);">🌍 CEFR Darajasini Baholash</h3>
          <p style="color:var(--t2);">A1 (Boshlang'ich) dan C2 (Mukammallik) gacha bo'lgan darajangizni aniqlash uchun progressiv qiyinlikdagi test.</p>
          <p style="color:var(--acc);font-size:0.85rem;font-weight:600;">⏱ ~20 daqiqa • 36 ta savol • 4 bo'lim</p>
        </div>
        <button class="btn" id="btn-cefr">🚀 CEFR Baholashni Boshlash</button>
      </div>
    </div>
    <hr class="divider">
    <div class="grid-4">
      <div class="glass-card" style="text-align:center;">
        <p class="feat-icon">📊</p>
        <h4 style="color:var(--t1);font-size:1rem;">Batafsil natijalar</h4>
        <p style="color:var(--t2);font-size:0.85rem;">Har bir bo'lim bo'yicha batafsil tahlil va tavsiyalar.</p>
      </div>
      <div class="glass-card" style="text-align:center;">
        <p class="feat-icon">🎯</p>
        <h4 style="color:var(--t1);font-size:1rem;">Haqiqiy savollar</h4>
        <p style="color:var(--t2);font-size:0.85rem;">Rasmiy test formatlariga asoslangan savollar.</p>
      </div>
      <div class="glass-card" style="text-align:center;">
        <p class="feat-icon">⚡</p>
        <h4 style="color:var(--t1);font-size:1rem;">Tezkor natija</h4>
        <p style="color:var(--t2);font-size:0.85rem;">Natijangizni bir zumda oling.</p>
      </div>
      <div class="glass-card" style="text-align:center;">
        <p class="feat-icon">🔒</p>
        <h4 style="color:var(--t1);font-size:1rem;">Xavfsiz</h4>
        <p style="color:var(--t2);font-size:0.85rem;">Ma'lumotlaringiz himoyalangan.</p>
      </div>
    </div>`;
    document.getElementById('btn-ielts').onclick = () => {
        Object.assign(state, { test_type: "ielts", page: "test", cs: 0, cq: 0, ans: {}, done: false }); render();
    };
    document.getElementById('btn-cefr').onclick = () => {
        Object.assign(state, { test_type: "cefr", page: "test", cs: 0, cq: 0, ans: {}, done: false }); render();
    };
}

function renderTest() {
    const ss = secs(), si = state.cs, qi = state.cq;
    const sec = ss[si], q = sec.questions[qi];
    const pf = state.test_type === "ielts" ? "i" : "c";
    const ak = `${pf}_${si}_${qi}`, tq = totalQ(), gi = globalIdx();
    const lbl = pf === "i" ? "IELTS Amaliy Test" : "CEFR Darajasini Baholash";
    const prog = ((gi + 1) / tq * 100).toFixed(1);

    let passageHtml = "";
    if (sec.passage) {
        const expanded = qi === 0;
        passageHtml = `
      <button class="passage-toggle" id="passage-btn">${qi === 0 ? "📄 Matnni o'qish uchun bosing" : "📄 Matnni qayta o'qish"}</button>
      <div class="passage-content${expanded ? ' open' : ''}" id="passage-box">
        <div class="passage-box">${nlToBr(sec.passage)}</div>
      </div>`;
    }

    let lvBadge = "";
    if (q.lv) lvBadge = `<span class="level-badge">${q.lv}</span>`;

    let inputHtml = "";
    const existing = state.ans[ak] || "";
    if (q.t === "mcq") {
        inputHtml = `<p style="color:var(--t2);font-size:0.9rem;margin-bottom:0.5rem;">Javobingizni tanlang:</p><div class="radio-group">`;
        q.o.forEach((opt, i) => {
            const sel = existing === opt ? "selected" : "";
            inputHtml += `<label class="radio-label ${sel}" data-val="${escHtml(opt)}">
        <span class="radio-dot"></span><span>${escHtml(opt)}</span></label>`;
        });
        inputHtml += `</div>`;
    } else if (q.t === "fill") {
        inputHtml = `<p style="color:var(--t2);font-size:0.9rem;margin-bottom:0.5rem;">Javobingizni yozing:</p>
      <input type="text" class="text-input" id="fill-input" value="${escHtml(existing)}" placeholder="Javobingiz...">`;
    } else if (q.t === "essay") {
        const mw = q.mw || 50;
        const wc = existing ? existing.trim().split(/\s+/).filter(x => x).length : 0;
        const cl = wc >= mw ? "#10B981" : "#F59E0B";
        inputHtml = `<p style="color:var(--t2);font-size:0.9rem;margin-bottom:0.5rem;">Javobingizni yozing (kamida ~${mw} so'z):</p>
      <textarea class="text-area" id="essay-input" placeholder="Javobingiz...">${escHtml(existing)}</textarea>
      <p class="word-count" style="color:${cl};" id="wc-label">📝 So'z soni: ${wc} / ${mw} minimum</p>`;
    }

    const showPrev = si > 0 || qi > 0;
    const isLastQ = qi === sec.questions.length - 1;
    const isLastS = si === ss.length - 1;

    app.innerHTML = `
    <h2 class="hero-title" style="font-size:1.8rem;">🌐 ${lbl}</h2>
    <p class="prog-label">📍 Bo'lim ${si + 1}/${ss.length} — Savol ${qi + 1}/${sec.questions.length} — Umumiy: ${gi + 1}/${tq}</p>
    <div class="progress-bar"><div class="progress-fill" style="width:${prog}%"></div></div>
    <div class="sec-header">${sec.name} — ${sec.desc}</div>
    ${passageHtml}
    <div class="q-card">
      <div class="q-num">Savol ${qi + 1} / ${sec.questions.length}${lvBadge}</div>
      <p style="color:var(--t1);font-size:1.1rem;line-height:1.8;">${nlToBr(q.q)}</p>
    </div>
    ${inputHtml}
    <hr class="divider">
    <div class="grid-3">
      <div>${showPrev ? '<button class="btn" id="btn-prev">⬅️ Oldingi</button>' : ''}</div>
      <div><button class="btn" id="btn-home">🏠 Bosh sahifa</button></div>
      <div>${isLastQ && isLastS ? '<button class="btn" id="btn-submit">✅ Testni topshirish</button>' : '<button class="btn" id="btn-next">Keyingi ➡️</button>'}</div>
    </div>`;

    // Passage toggle
    const pbtn = document.getElementById('passage-btn');
    if (pbtn) pbtn.onclick = () => document.getElementById('passage-box').classList.toggle('open');

    // MCQ
    document.querySelectorAll('.radio-label').forEach(label => {
        label.onclick = () => {
            document.querySelectorAll('.radio-label').forEach(l => l.classList.remove('selected'));
            label.classList.add('selected');
            state.ans[ak] = label.dataset.val;
        };
    });

    // Fill
    const fi = document.getElementById('fill-input');
    if (fi) fi.oninput = () => { state.ans[ak] = fi.value; };

    // Essay
    const ei = document.getElementById('essay-input');
    if (ei) {
        const mw = q.mw || 50;
        ei.oninput = () => {
            state.ans[ak] = ei.value;
            const wc = ei.value.trim().split(/\s+/).filter(x => x).length;
            const cl = wc >= mw ? "#10B981" : "#F59E0B";
            document.getElementById('wc-label').style.color = cl;
            document.getElementById('wc-label').textContent = `📝 So'z soni: ${wc} / ${mw} minimum`;
        };
    }

    // Nav
    const bp = document.getElementById('btn-prev');
    if (bp) bp.onclick = () => {
        if (qi > 0) state.cq = qi - 1;
        else { state.cs = si - 1; state.cq = ss[si - 1].questions.length - 1; }
        render();
    };
    document.getElementById('btn-home').onclick = () => { state.page = "welcome"; render(); };
    const bn = document.getElementById('btn-next');
    if (bn) bn.onclick = () => {
        if (isLastQ) { state.cs = si + 1; state.cq = 0; }
        else state.cq = qi + 1;
        render();
    };
    const bs = document.getElementById('btn-submit');
    if (bs) bs.onclick = () => { state.done = true; state.page = "results"; render(); };
}

function renderResults() {
    let html = `<h1 class="hero-title">📊 Natijalaringiz</h1>`;

    if (state.test_type === "ielts") {
        const { scores, ov } = calcIelts();
        const d = BAND_DESC[ov] || ["", ""];
        html += `
      <div class="result-hero">
        <p style="color:var(--t2);font-size:1.1rem;">Sizning taxminiy IELTS Band Balingiz</p>
        <div class="big-score">${ov}</div>
        <p style="color:var(--t1);font-size:1.4rem;font-weight:700;margin-top:0.5rem;">${d[0]}</p>
        <p style="color:var(--t2);margin-top:0.5rem;">${d[1]}</p>
      </div>
      <p style="color:var(--t1);font-size:1.1rem;text-align:center;">${motivation("ielts", ov)}</p>
      <h3 style="color:var(--t1);margin:1.5rem 0 1rem;">📋 Bo'limlar bo'yicha natijalar</h3>`;
        scores.forEach(s => {
            html += `
        <div class="score-row">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:var(--t1);font-weight:600;">${s.n}</span>
            <span style="color:var(--p2);font-weight:800;font-size:1.3rem;">Band ${s.b}</span>
          </div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${(s.p * 100).toFixed(1)}%"></div></div>`;
        });
    } else {
        const { scores, lv, r } = calcCefr();
        const d = CEFR_DESC[lv] || ["", ""];
        html += `
      <div class="result-hero">
        <p style="color:var(--t2);font-size:1.1rem;">Sizning taxminiy CEFR Darajangiz</p>
        <div class="big-score">${lv}</div>
        <p style="color:var(--t1);font-size:1.4rem;font-weight:700;margin-top:0.5rem;">${d[0]}</p>
        <p style="color:var(--t2);margin-top:0.5rem;">${d[1]}</p>
      </div>
      <p style="color:var(--t1);font-size:1.1rem;text-align:center;">${motivation("cefr", lv)}</p>
      <h3 style="color:var(--t1);margin:1.5rem 0 1rem;">📋 Bo'limlar bo'yicha natijalar</h3>`;
        scores.forEach(s => {
            html += `
        <div class="score-row">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:var(--t1);font-weight:600;">${s.n}</span>
            <span style="color:var(--acc);font-weight:800;">${s.c}/${s.t} to'g'ri (${Math.round(s.p * 100)}%)</span>
          </div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${(s.p * 100).toFixed(1)}%"></div></div>`;
        });
    }

    html += `<hr class="divider">
    <h3 style="color:var(--t1);margin-bottom:1rem;">💡 Yaxshilanish uchun maslahatlar</h3>
    <div class="glass-card">
      <ul style="color:var(--t2);line-height:2.2;font-size:1rem;padding-left:1.2rem;">
        <li>📖 <strong>O'qish</strong>: Har kuni ingliz tilidagi gazeta, jurnal va ilmiy maqolalar o'qing.</li>
        <li>🎧 <strong>Tinglash</strong>: Ingliz tilidagi podkastlar, TED ma'ruzalar va yangiliklarni tinglang.</li>
        <li>✍️ <strong>Yozish</strong>: Esse yozing va grammatika hamda izchillik bo'yicha fikr oling.</li>
        <li>🗣️ <strong>Gapirish</strong>: Ona tilida so'zlashuvchilar bilan suhbatlashing.</li>
        <li>📝 <strong>Grammatika</strong>: Conditional, passive voice va reported speech kabi murakkab tuzilmalarni takrorlang.</li>
        <li>📚 <strong>Lug'at</strong>: Har kuni 10 ta yangi so'z o'rganing va ularni jumla ichida ishlating.</li>
      </ul>
    </div>
    <hr class="divider">
    <div class="grid-2">
      <button class="btn" id="btn-retry">🔄 Boshqa test topshirish</button>
      <button class="btn" id="btn-review">📝 Javoblarni ko'rish</button>
    </div>`;

    app.innerHTML = html;
    confetti();

    document.getElementById('btn-retry').onclick = () => {
        Object.assign(state, { page: "welcome", test_type: null, ans: {}, done: false, cs: 0, cq: 0 }); render();
    };
    document.getElementById('btn-review').onclick = () => { state.page = "review"; render(); };
}

function renderReview() {
    const ss = secs(), pf = state.test_type === "ielts" ? "i" : "c";
    let html = `<h1 class="hero-title">📝 Javoblarni Ko'rish</h1>`;

    ss.forEach((sec, si) => {
        html += `<div class="sec-header">${sec.name}</div>`;
        sec.questions.forEach((q, qi) => {
            const k = `${pf}_${si}_${qi}`;
            const ua = state.ans[k] || "—";
            let cl, ok, ic, bc;
            if (q.t === "essay") { cl = "✍️ Esse (avtomatik baholandi)"; ok = null; }
            else if (q.t === "fill") { cl = `✅ ${q.a}`; ok = !!(ua && ua !== "—" && ua.toLowerCase().includes(q.a.toLowerCase())); }
            else { cl = `✅ ${q.a}`; ok = (ua === q.a); }
            if (ok === true) { ic = "✅"; bc = "#10B981"; }
            else if (ok === false) { ic = "❌"; bc = "#EF4444"; }
            else { ic = "✍️"; bc = "#F59E0B"; }
            const qt = q.q.length > 120 ? q.q.substring(0, 120) + "..." : q.q;
            const uat = ua ? String(ua).substring(0, 200) : "—";
            html += `
        <div class="review-item" style="background:rgba(30,27,75,0.5);border-left:4px solid ${bc};">
          <p style="color:var(--t3);font-size:0.85rem;margin:0;">S${qi + 1}: ${escHtml(qt)}</p>
          <p style="color:var(--t1);margin:0.3rem 0 0;">${ic} Sizning javobingiz: <strong>${escHtml(uat)}</strong></p>
          <p style="color:#10B981;font-size:0.85rem;margin:0;">To'g'ri javob: ${cl}</p>
        </div>`;
        });
    });

    html += `<hr class="divider">
    <button class="btn" id="btn-back-results">⬅️ Natijalarga qaytish</button>`;

    app.innerHTML = html;
    document.getElementById('btn-back-results').onclick = () => { state.page = "results"; render(); };
}

// ═══════════════════════════════════════════════
// ROUTER
// ═══════════════════════════════════════════════
function render() {
    window.scrollTo(0, 0);
    switch (state.page) {
        case "welcome": renderWelcome(); break;
        case "test": renderTest(); break;
        case "results": renderResults(); break;
        case "review": renderReview(); break;
        default: renderWelcome();
    }
}

render();
