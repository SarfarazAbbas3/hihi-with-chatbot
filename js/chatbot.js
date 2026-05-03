// ================================================================
// Hihi Digitizing — Real AI Chatbot (Claude API powered)
// ================================================================
(function () {
  const css = `
  #hd-fab{position:fixed;bottom:175px;right:28px;width:58px;height:58px;
    background:linear-gradient(135deg,#0d6efd,#0043b4);border-radius:50%;
    border:none;cursor:pointer;z-index:9990;display:flex;align-items:center;
    justify-content:center;box-shadow:0 6px 22px rgba(13,110,253,.55);
    animation:hdPulse 2.4s ease-in-out infinite;transition:transform .2s;}
  #hd-fab:hover{transform:scale(1.1);}
  @keyframes hdPulse{0%,100%{box-shadow:0 6px 22px rgba(13,110,253,.55);}50%{box-shadow:0 6px 34px rgba(13,110,253,.9);}}
  #hd-fab svg{width:26px;height:26px;fill:#fff;}
  #hd-badge{position:absolute;top:-3px;right:-3px;background:#e74c3c;color:#fff;
    border-radius:50%;width:19px;height:19px;font-size:11px;font-weight:700;
    display:flex;align-items:center;justify-content:center;}
  #hd-box{position:fixed;bottom:248px;right:28px;width:370px;height:515px;
    background:#fff;border-radius:20px;overflow:hidden;z-index:9991;
    box-shadow:0 24px 70px rgba(0,0,0,.22);display:none;flex-direction:column;
    font-family:'Inter',sans-serif;border:1px solid rgba(0,0,0,.07);}
  #hd-box.hd-open{display:flex;animation:hdSlide .28s ease;}
  @keyframes hdSlide{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
  .hd-head{background:linear-gradient(135deg,#0d6efd,#0043b4);padding:14px 16px;
    display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}
  .hd-head-l{display:flex;align-items:center;gap:10px;}
  .hd-av{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.18);
    display:flex;align-items:center;justify-content:center;}
  .hd-av svg{width:22px;height:22px;fill:#fff;}
  .hd-name{color:#fff;font-weight:700;font-size:14px;margin:0;}
  .hd-status{color:rgba(255,255,255,.75);font-size:11px;margin:0;}
  .hd-dot{width:7px;height:7px;background:#2ecc71;border-radius:50%;display:inline-block;margin-right:4px;}
  .hd-close-btn{background:none;border:none;color:rgba(255,255,255,.85);font-size:20px;cursor:pointer;padding:0;}
  .hd-msgs{flex:1;overflow-y:auto;padding:14px 14px 6px;display:flex;flex-direction:column;gap:10px;background:#f5f7ff;}
  .hd-msgs::-webkit-scrollbar{width:3px;}
  .hd-msgs::-webkit-scrollbar-thumb{background:#ccc;border-radius:3px;}
  .hd-b{max-width:86%;padding:10px 14px;border-radius:16px;font-size:13.5px;line-height:1.56;word-break:break-word;}
  .hd-bot{background:#fff;color:#1a1a2e;border-radius:4px 16px 16px 16px;box-shadow:0 2px 8px rgba(0,0,0,.08);align-self:flex-start;}
  .hd-user{background:linear-gradient(135deg,#0d6efd,#0043b4);color:#fff;border-radius:16px 16px 4px 16px;align-self:flex-end;}
  .hd-typ-wrap{align-self:flex-start;}
  .hd-typ{display:flex;gap:5px;padding:11px 14px;background:#fff;border-radius:4px 16px 16px 16px;box-shadow:0 2px 8px rgba(0,0,0,.08);}
  .hd-typ span{width:8px;height:8px;background:#adb5bd;border-radius:50%;animation:hdDot 1.2s infinite;}
  .hd-typ span:nth-child(2){animation-delay:.2s;}
  .hd-typ span:nth-child(3){animation-delay:.4s;}
  @keyframes hdDot{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-7px);}}
  .hd-quick{display:flex;flex-wrap:wrap;gap:5px;padding:6px 14px 4px;flex-shrink:0;background:#fff;}
  .hd-qb{background:#e8f0fe;color:#0d6efd;border:none;border-radius:20px;padding:5px 12px;font-size:12px;cursor:pointer;transition:all .2s;font-weight:500;}
  .hd-qb:hover{background:#0d6efd;color:#fff;}
  .hd-foot{padding:10px 12px 12px;border-top:1px solid #f0f0f0;background:#fff;display:flex;gap:8px;align-items:flex-end;flex-shrink:0;}
  .hd-inp{flex:1;border:1.5px solid #e0e0e0;border-radius:12px;padding:9px 12px;font-size:13.5px;resize:none;outline:none;max-height:90px;font-family:inherit;transition:border-color .2s;background:#fafafa;}
  .hd-inp:focus{border-color:#0d6efd;background:#fff;}
  .hd-send{width:38px;height:38px;border:none;border-radius:11px;cursor:pointer;background:linear-gradient(135deg,#0d6efd,#0043b4);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform .2s;}
  .hd-send:hover{transform:scale(1.07);}
  .hd-send svg{width:17px;height:17px;fill:#fff;}
  .hd-send:disabled{opacity:.5;cursor:not-allowed;transform:none;}
  .hd-pw{text-align:center;font-size:10px;color:#bbb;padding:3px 0 7px;background:#fff;}
  @media(max-width:480px){#hd-box{width:calc(100vw - 16px);right:8px;bottom:220px;height:450px;}#hd-fab{right:14px;bottom:165px;}}`;

  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  document.body.insertAdjacentHTML('beforeend', `
  <button id="hd-fab" title="Chat with AI">
    <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
    <div id="hd-badge">1</div>
  </button>
  <div id="hd-box">
    <div class="hd-head">
      <div class="hd-head-l">
        <div class="hd-av"><svg viewBox="0 0 24 24"><path d="M12 3C6.5 3 2 6.58 2 11c0 2.12.97 4.05 2.63 5.49L4 21l4.82-1.61C10.14 19.79 11.07 20 12 20c5.5 0 10-3.58 10-8s-4.5-9-10-9z"/></svg></div>
        <div>
          <p class="hd-name">Hihi Digitizing AI</p>
          <p class="hd-status"><span class="hd-dot"></span>Online — any language</p>
        </div>
      </div>
      <button class="hd-close-btn" id="hd-close">✕</button>
    </div>
    <div class="hd-msgs" id="hd-msgs">
      <div class="hd-b hd-bot">👋 Hi! I'm the <strong>Hihi Digitizing AI</strong>.<br><br>Ask me <em>anything</em> — pricing, services, file formats, how to order — in <strong>any language</strong>! 🌍</div>
    </div>
    <div class="hd-quick" id="hd-quick">
      <button class="hd-qb">💰 Pricing</button>
      <button class="hd-qb">⏱ Delivery</button>
      <button class="hd-qb">📁 Formats</button>
      <button class="hd-qb">🧵 Services</button>
      <button class="hd-qb">📦 How to Order</button>
      <button class="hd-qb">📞 Contact</button>
    </div>
    <div class="hd-foot">
      <textarea class="hd-inp" id="hd-inp" rows="1" placeholder="Type in any language..."></textarea>
      <button class="hd-send" id="hd-send"><svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></button>
    </div>
    <div class="hd-pw">Powered by Claude AI • Hihi Digitizing</div>
  </div>`);

  const SYSTEM = `You are a friendly AI support agent for Hihi Digitizing Services — a professional embroidery digitizing company based in Karachi, Pakistan.

CRITICAL: Always reply in the EXACT same language the customer writes in. Urdu→Urdu, Arabic→Arabic, Turkish→Turkish, Spanish→Spanish, French→French, English→English. Never switch languages.

COMPANY: Hihi Digitizing Services | Karachi, Pakistan
WhatsApp: +92 345 2669812 | Email: hihidigitizing@gmail.com | Web: hihidigitizing.com

SERVICES: Embroidery Digitizing, Vector Conversion, Patch Digitizing, Cap Digitizing, 3D Puff, Applique, Custom Design

PRICING (approximate): Simple $5-15 | Medium $15-30 | Complex $30-60+ | Vector $5-20 | Rush +50%

TURNAROUND: Standard 2-3 days | Urgent 24hr (extra) | Same-day (simple designs, extra)

FORMATS OUTPUT: DST, PES, JEF, EXP, XXX, VP3, EMB, HUS, SEW, TAP, CND, VIP, 10O (all machine brands)
INPUT: JPG, PNG, PDF, AI, EPS, SVG, PSD

PLACEMENTS: Left Chest, Right Chest, Center Chest, Full Front, Full Back/Jacket Back, Upper Back, Left/Right Sleeve, Cap Front/Side/Back, Collar, Pocket, Waistband, Custom

HOW TO ORDER: 1) Register on website 2) Fill order form 3) Upload design file 4) Submit 5) Get quote 6) Approve 7) Receive file via email

Be concise (under 180 words), warm, helpful. Use bullet points and bold for clarity. End with a helpful offer or question.`;

  let history = [];
  let busy = false;

  const fab   = document.getElementById('hd-fab');
  const box   = document.getElementById('hd-box');
  const closeB= document.getElementById('hd-close');
  const msgs  = document.getElementById('hd-msgs');
  const inp   = document.getElementById('hd-inp');
  const sendB = document.getElementById('hd-send');
  const badge = document.getElementById('hd-badge');
  const quick = document.getElementById('hd-quick');

  function addMsg(text, who) {
    const d = document.createElement('div');
    d.className = `hd-b hd-${who}`;
    d.innerHTML = text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    const w = document.createElement('div');
    w.className='hd-typ-wrap'; w.id='hd-typ';
    w.innerHTML='<div class="hd-typ"><span></span><span></span><span></span></div>';
    msgs.appendChild(w); msgs.scrollTop = msgs.scrollHeight;
  }
  function hideTyping(){ document.getElementById('hd-typ')?.remove(); }

  function fallback(t){
    const l = t.toLowerCase();
    if(/price|cost|rate|how much|كم|سعر|قیمت|fiyat|precio|prix/i.test(l))
      return '💰 **Pricing (approx):**\n• Simple: $5–$15\n• Medium: $15–$30\n• Complex: $30–$60+\n• Vector: $5–$20\n• Rush 24hr: +50%\n\nSubmit your design for exact quote! 📧 hihidigitizing@gmail.com';
    if(/time|fast|urgent|how long|delivery|وقت|süre|tiempo|delai/i.test(l))
      return '⏱ **Delivery:**\n• Standard: 2–3 days\n• Urgent 24hr: available\n• Same-day: available\n\nUrgent? WhatsApp: **+92 345 2669812**';
    if(/format|dst|pes|jef|file|output/i.test(l))
      return '📁 **Formats:** DST, PES, JEF, EXP, XXX, VP3, EMB, HUS, SEW, TAP + more\n\nTell us your machine brand — we send the right format!';
    if(/order|how to|place|start/i.test(l))
      return '📦 **How to Order:**\n1. Register/Login\n2. Fill order form\n3. Upload design file\n4. Submit → get quote\n5. Approve → file to email\n\n👉 hihidigitizing.com/order.html';
    if(/contact|whatsapp|phone|email/i.test(l))
      return '📞 **Contact:**\n• WhatsApp: **+92 345 2669812**\n• Email: **hihidigitizing@gmail.com**\n\nWe reply within minutes! 🚀';
    if(/service|offer|what do|digitiz/i.test(l))
      return '🧵 **Services:**\n• Embroidery Digitizing\n• Vector Conversion\n• Patch & Cap Digitizing\n• 3D Puff & Applique\n• Left Chest, Jacket Back, Sleeve placements\n\nWhat can I help you with?';
    return '😊 For detailed help:\n📱 WhatsApp: **+92 345 2669812**\n📧 Email: **hihidigitizing@gmail.com**\n\nWe\'re here to help with all your digitizing needs!';
  }

  async function sendMsg(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true; sendB.disabled = true;
    quick.style.display = 'none';
    addMsg(text, 'user');
    inp.value = ''; inp.style.height = 'auto';
    showTyping();
    history.push({ role:'user', content: text });

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'anthropic-dangerous-direct-browser-access':'true'
        },
        body: JSON.stringify({
          model:'claude-sonnet-4-20250514',
          max_tokens:500,
          system: SYSTEM,
          messages: history.slice(-14)
        })
      });
      hideTyping();
      const data = await res.json();
      const reply = data?.content?.[0]?.text || fallback(text);
      history.push({ role:'assistant', content: reply });
      addMsg(reply, 'bot');
    } catch(e) {
      hideTyping();
      const reply = fallback(text);
      history.push({ role:'assistant', content: reply });
      addMsg(reply, 'bot');
    }
    busy = false; sendB.disabled = false;
  }

  fab.addEventListener('click', ()=>{ box.classList.toggle('hd-open'); badge.style.display='none'; });
  closeB.addEventListener('click', ()=> box.classList.remove('hd-open'));
  sendB.addEventListener('click', ()=> sendMsg(inp.value));
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMsg(inp.value);} });
  inp.addEventListener('input', ()=>{ inp.style.height='auto'; inp.style.height=Math.min(inp.scrollHeight,90)+'px'; });

  const qMap = {
    '💰 Pricing':'What are your prices for embroidery digitizing?',
    '⏱ Delivery':'How long does it take to complete an order?',
    '📁 Formats':'What output file formats do you support?',
    '🧵 Services':'What digitizing services do you offer?',
    '📦 How to Order':'How do I place an order?',
    '📞 Contact':'How can I contact Hihi Digitizing?'
  };
  document.querySelectorAll('.hd-qb').forEach(btn=>{
    btn.addEventListener('click',()=> sendMsg(qMap[btn.textContent.trim()] || btn.textContent));
  });
})();
