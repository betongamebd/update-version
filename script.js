// ============================================
// ⚠️ ADMIN CONFIGURATION AREA
// ============================================
const CONFIG = {
    // 1. লগইন স্ক্রিপ্ট লিংক (পুরানো শিটের লিংক)
    authScriptURL: "https://script.google.com/macros/s/AKfycbxu23YNqJbDImYa8SFexSz-1SWKRrgkjx2xEM1Dazo-jb8t1PHosE15qkK3b3zDl7g7yA/exec", 

    // 2. ভিআইপি কোড স্ক্রিপ্ট লিংক (নতুন শিটের লিংক)
    vipScriptURL: "https://script.google.com/macros/s/AKfycbx1XbbV0fxb0u6CJLYVx1ItygI-cjCKng4fetKTRNVvd0lO-YYjCOyFH3Jgsxy03NgHxA/exec",

    noticeText: "🚀 Welcome to ProToolsHub! 🔥 Get 50% OFF on Yearly Plan! ⚡ Instant Activation with Bkash/Nagad.",
    logoImageURL: "https://i.imgur.com/your-logo.png", 
    useImageLogo: false, 
    courses: [
        { title: "CPA Marketing", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80" },
        { title: "Ethical Hacking", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&q=80" },
        { title: "Advance Data Entry", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80" },
        { title: "Python Automation", image: "https://images.unsplash.com/photo-1515879433056-bfab115c18e9?w=500&q=80" },
        { title: "Email Secret Master", image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=500&q=80" },
    ]
};

// ============================================
// 🔥 CORE DATA (MERGED FROM YOUR FILES)
// ============================================
const TOOLS_DATA = {
    ua: {
        versions: { browser: {'Chrome': '143.0.7559.31', 'Edge': '143.0.3650.96', 'Opera': '125.0.5729.49', 'Firefox': '146.0.1', 'Safari': '26.0'}, social: {'Facebook': '543.0.0.55.73', 'Instagram': '410.1.0.63.71', 'TikTok': '43.9.5', 'WhatsApp': '2.25.37.77', 'Telegram': '12.3.0'} },
        locales: {'US': { code: 'en-US', iso: 'US' }, 'UK': { code: 'en-GB', iso: 'GB' }, 'CA': { code: 'en-CA', iso: 'CA' }, 'AU': { code: 'en-AU', iso: 'AU' } },
        deviceDB: {'Samsung': ['SM-S928B', 'SM-S928U', 'SM-S921B'], 'Google Pixel': ['Pixel 9 Pro', 'Pixel 8'], 'OnePlus': ['CPH2581', 'NE2210'], 'Motorola': ['motorola edge 50 ultra', 'moto g stylus 5G'], 'Apple': ['iPhone17,1', 'iPhone16,2', 'iPhone15,3']},
        countryBrands: {'US': ['Samsung', 'Google Pixel', 'Motorola', 'Apple'], 'UK': ['Samsung', 'Xiaomi', 'Apple'], 'CA': ['Samsung', 'LG', 'Apple'], 'AU': ['Samsung', 'Oppo', 'Apple']}
    },
    email: {
        maleNames: ["James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles", "Christopher", "Daniel", "Matthew", "Anthony"],
        femaleNames: ["Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen", "Nancy", "Lisa", "Margaret", "Betty"],
        titles: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson"],
        domains: ["gmail.com", "outlook.com", "yahoo.com"]
    },
    number: {
        'us': { code: '+1', prefixes: ['212', '310', '415', '305', '702'], digits: 7 },
        'uk': { code: '+44', prefixes: ['71', '72', '73', '74', '75'], digits: 8 },
        'bd': { code: '+880', prefixes: ['17', '13', '19', '14', '18', '16', '15'], digits: 8 },
        'ca': { code: '+1', prefixes: ['416', '647', '604'], digits: 7 },
        'au': { code: '+61', prefixes: ['40', '41', '42'], digits: 7 }
    },
    address: {
        US: { zip: "#####", states: {"California": ["Los Angeles", "San Francisco"], "New York": ["New York City", "Buffalo"], "Texas": ["Houston", "Dallas"]} },
        UK: { zip: "??# #??", states: {"England": ["London", "Manchester"], "Scotland": ["Glasgow", "Edinburgh"]} },
        CA: { zip: "?#? #?#", states: {"Ontario": ["Toronto", "Ottawa"], "British Columbia": ["Vancouver", "Victoria"]} },
        AU: { zip: "####", states: {"New South Wales": ["Sydney", "Newcastle"], "Victoria": ["Melbourne", "Geelong"]} }
    },
    streets: ["Main St", "High St", "Church St", "King St", "Queen St", "Park Rd", "Victoria Rd", "Station Rd", "London Rd", "George St", "Broadway", "Maple Ave", "Oak St"]
};

// Helpers
const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getBuild = () => rnd(['UP1A.231005.007', 'TP1A.220624.014']);
const getChromeVer = () => `143.0.${Math.floor(Math.random()*5000)}.${Math.floor(Math.random()*150)}`;

// ============================================
// MAIN LOGIC
// ============================================
let isLoggedIn = false;
let currentTool = null;

window.onload = function() {
    setupSite();
    checkLoginStatus();
};

function setupSite() {
    const imgLogo = document.getElementById('imgLogo');
    const textLogo = document.getElementById('textLogo');
    if (CONFIG.useImageLogo && CONFIG.logoImageURL) { imgLogo.src = CONFIG.logoImageURL; imgLogo.classList.remove('hidden'); textLogo.classList.add('hidden'); } 
    else { imgLogo.classList.add('hidden'); textLogo.classList.remove('hidden'); }
    
    document.getElementById('noticeText').innerText = CONFIG.noticeText;

    const courseHTML = [...CONFIG.courses, ...CONFIG.courses].map(course => `
        <div class="marquee-item group relative">
            <img src="${course.image}" alt="${course.title}">
            <div class="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 p-3 text-center">
                <span class="font-bold text-white text-xs sm:text-sm whitespace-normal">${course.title}</span>
            </div>
        </div>
    `).join('');
    
    if(document.getElementById('publicCourseMarquee')) document.getElementById('publicCourseMarquee').innerHTML = courseHTML;
    if(document.getElementById('dashboardCourseMarquee')) document.getElementById('dashboardCourseMarquee').innerHTML = courseHTML;
}

function checkLoginStatus() {
    const user = JSON.parse(localStorage.getItem('proToolsUser'));
    if (user && user.isLoggedIn) {
        isLoggedIn = true;
        document.getElementById('home-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');
        document.getElementById('menuPublic').classList.add('hidden');
        document.getElementById('menuPrivate').classList.remove('hidden');
        const navBtn = document.getElementById('navAuthBtn');
        navBtn.innerHTML = `<i class="ph ph-sign-out mr-1.5"></i> Logout`;
        navBtn.classList.replace('bg-white/10', 'bg-red-600');
        navBtn.onclick = logout;
        document.getElementById('dashUserName').innerText = user.name || "User";
        updatePlanBadge(user.plan);
    }
}

function updatePlanBadge(plan) {
    const badge = document.getElementById('userPlanBadge');
    const dashPlan = document.getElementById('dashUserPlan');
    const isPremium = (plan && plan !== 'Free');
    
    badge.innerText = isPremium ? "PREMIUM" : "FREE";
    badge.className = `hidden md:inline-block text-[10px] px-2 py-0.5 rounded border font-mono font-bold ${isPremium ? "text-green-400 border-green-500/20 bg-green-500/10" : "text-red-400 border-red-500/20 bg-red-500/10 animate-pulse"}`;
    badge.classList.remove('hidden');
    
    dashPlan.innerText = isPremium ? `${plan} ✅` : "Locked 🔒";
    dashPlan.className = isPremium ? "text-green-400 font-bold" : "text-red-400 font-bold";

    const iconClass = isPremium ? "ph-arrow-square-out text-green-400" : "ph-lock-key text-gray-500";
    ['ua', 'email', 'validator', 'number', 'address'].forEach(id => {
        const icon = document.getElementById(`lockIcon_${id}`);
        if(icon) icon.className = `ph ${iconClass} transition`;
    });
}

function checkAccess(toolId) {
    const user = JSON.parse(localStorage.getItem('proToolsUser'));
    if (!user || !user.isLoggedIn) { alert("Please login first!"); return; }
    if (!user.plan || user.plan === 'Free') { document.getElementById('lockModal').classList.remove('hidden'); } 
    else { loadTool(toolId); }
}

function redeemVipCode() {
    const codeInput = document.getElementById('vipCodeInput');
    const code = codeInput.value.trim();
    const user = JSON.parse(localStorage.getItem('proToolsUser'));
    
    if (!user || !user.isLoggedIn) { alert("Please login first!"); return; }
    if (!code) { alert("⚠️ Please enter a code!"); return; }

    const btn = document.querySelector('#vipCodeInput + button');
    const originalText = btn.innerText;
    btn.innerText = "Verifying...";
    btn.disabled = true;

    const data = new URLSearchParams();
    data.append('action', 'redeem');
    data.append('email', user.email);
    data.append('code', code);

    fetch(CONFIG.vipScriptURL, { method: 'POST', body: data })
    .then(res => res.json())
    .then(result => {
        if (result.result === 'success') {
            alert(`✅ Success! Plan Updated to: ${result.newPlan}`);
            user.plan = result.newPlan;
            localStorage.setItem('proToolsUser', JSON.stringify(user));
            updatePlanBadge(result.newPlan);
            document.getElementById('lockModal').classList.add('hidden');
            codeInput.value = "";
        } else {
            alert("❌ " + result.message);
        }
    })
    .catch(err => { alert("❌ Network/Server Error!"); console.error(err); })
    .finally(() => { btn.innerText = originalText; btn.disabled = false; });
}

// ============================================
// 🛠️ TOOL LOADERS & LOGIC
// ============================================
function loadTool(toolId) {
    currentTool = toolId;
    const consoleDiv = document.getElementById('toolConsole');
    const title = document.getElementById('activeToolName');
    const output = document.getElementById('consoleOutput');
    const controls = document.getElementById('toolControls');
    
    consoleDiv.classList.remove('hidden');
    window.scrollTo({ top: consoleDiv.offsetTop - 100, behavior: 'smooth' });
    output.innerHTML = "";
    controls.innerHTML = "";

    // 1. UA GENERATOR
    if(toolId === 'ua') {
        title.innerHTML = `<i class="ph-fill ph-mask-happy text-purple-400"></i> User Agent Generator`;
        output.innerHTML = `<div class="generator-grid"><div><label class="gen-label">Country</label><select id="uaCountry" class="gen-input" onchange="updateUABrands()"><option value="US">USA</option><option value="UK">UK</option><option value="CA">Canada</option><option value="AU">Australia</option></select></div><div><label class="gen-label">Platform</label><select id="uaOS" class="gen-input" onchange="updateUABrands()"><option value="Android">Android</option><option value="iOS">iOS</option><option value="Windows">Windows</option><option value="Random">Random</option></select></div><div class="full-width"><label class="gen-label">Brand</label><select id="uaBrand" class="gen-input"></select></div><div><label class="gen-label">Type</label><select id="uaEnv" class="gen-input" onchange="updateUAApps()"><option value="browser">Browser</option><option value="social">Social App</option></select></div><div><label class="gen-label">App</label><select id="uaApp" class="gen-input"></select></div><div><label class="gen-label">Qty</label><input type="number" id="uaQty" class="gen-input" value="10"></div></div><textarea id="uaResult" class="w-full h-32 bg-black/50 border border-white/10 rounded-lg p-3 mt-4 text-green-400 font-mono text-xs focus:outline-none" readonly></textarea>`;
        controls.innerHTML = `<button onclick="runUAGenerator()" class="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-bold text-sm">Generate UAs</button>`;
        setTimeout(() => { updateUABrands(); updateUAApps(); }, 100);
    }
    // 2. EMAIL GENERATOR
    else if(toolId === 'email') {
        title.innerHTML = `<i class="ph-fill ph-envelope-open text-orange-400"></i> Email Generator`;
        output.innerHTML = `<div class="generator-grid"><div class="full-width"><label class="gen-label">Quantity</label><input type="number" id="emailQty" class="gen-input" value="50"></div></div><textarea id="emailResult" class="w-full h-48 bg-black/50 border border-white/10 rounded-lg p-3 mt-4 text-green-400 font-mono text-xs focus:outline-none" readonly></textarea>`;
        controls.innerHTML = `<button onclick="runEmailGenerator()" class="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-bold text-sm">Generate Emails</button>`;
    }
    // 3. EMAIL VALIDATOR
    else if(toolId === 'validator') {
        title.innerHTML = `<i class="ph-fill ph-shield-check text-green-400"></i> Email Validator`;
        output.innerHTML = `<textarea id="validInput" class="w-full h-24 bg-black/50 border border-white/10 rounded-lg p-3 text-white font-mono text-xs focus:outline-none" placeholder="Paste emails here (one per line)..."></textarea><div class="mt-4 h-40 overflow-y-auto"><table class="val-table"><thead><tr><th>Email</th><th>Status</th><th>Result</th></tr></thead><tbody id="validResult"></tbody></table></div>`;
        controls.innerHTML = `<button onclick="runEmailValidator()" class="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-bold text-sm">Check MX</button>`;
    }
    // 4. NUMBER GENERATOR
    else if(toolId === 'number') {
        title.innerHTML = `<i class="ph-fill ph-device-mobile text-purple-400"></i> Number Generator`;
        output.innerHTML = `<div class="generator-grid"><div><label class="gen-label">Country</label><select id="numCountry" class="gen-input"><option value="us">USA (+1)</option><option value="uk">UK (+44)</option><option value="bd">Bangladesh (+880)</option><option value="ca">Canada (+1)</option><option value="au">Australia (+61)</option></select></div><div><label class="gen-label">Quantity</label><input type="number" id="numQty" class="gen-input" value="50"></div></div><textarea id="numResult" class="w-full h-40 bg-black/50 border border-white/10 rounded-lg p-3 mt-4 text-green-400 font-mono text-xs focus:outline-none" readonly></textarea>`;
        controls.innerHTML = `<button onclick="runNumberGenerator()" class="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-bold text-sm">Generate Numbers</button>`;
    }
    // 5. ADDRESS GENERATOR
    else if(toolId === 'address') {
        title.innerHTML = `<i class="ph-fill ph-map-pin text-yellow-400"></i> Address Generator`;
        output.innerHTML = `<div class="generator-grid"><div><label class="gen-label">Country</label><select id="addrCountry" class="gen-input"><option value="US">USA</option><option value="UK">UK</option><option value="CA">Canada</option><option value="AU">Australia</option></select></div><div><label class="gen-label">Quantity</label><input type="number" id="addrQty" class="gen-input" value="5"></div></div><div id="addrResult" class="mt-4 space-y-2 h-40 overflow-y-auto text-xs text-gray-300"></div>`;
        controls.innerHTML = `<button onclick="runAddressGenerator()" class="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-bold text-sm">Generate Addresses</button>`;
    }
}

// Logic Functions
function updateUABrands() { const os = document.getElementById('uaOS').value; const c = document.getElementById('uaCountry').value; const b = document.getElementById('uaBrand'); b.innerHTML = ''; if(os === 'Android') { (TOOLS_DATA.ua.countryBrands[c] || TOOLS_DATA.ua.countryBrands['US']).forEach(x => b.add(new Option(x, x))); b.add(new Option('Random','Random')); } else if(os === 'iOS') b.add(new Option('Apple','Apple')); else b.add(new Option('PC/Mac','PC')); }
function updateUAApps() { const env = document.getElementById('uaEnv').value; const app = document.getElementById('uaApp'); app.innerHTML = ''; Object.keys(TOOLS_DATA.ua.versions[env]).forEach(k => app.add(new Option(k, k))); app.add(new Option('Random', 'Random')); }
function runUAGenerator() { const qty = document.getElementById('uaQty').value; let res = []; for(let i=0; i<qty; i++) res.push(`Mozilla/5.0 (Linux; Android 14; ${rnd(TOOLS_DATA.ua.deviceDB.Samsung)}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${TOOLS_DATA.ua.versions.browser.Chrome} Mobile Safari/537.36`); document.getElementById('uaResult').value = res.join('\n'); }
function runEmailGenerator() { const qty = document.getElementById('emailQty').value; let res = []; for(let i=0; i<qty; i++) { let name = rnd(TOOLS_DATA.email.maleNames).toLowerCase() + rnd(TOOLS_DATA.email.titles).toLowerCase(); res.push(`${name}${Math.floor(Math.random()*999)}@${rnd(TOOLS_DATA.email.domains)}`); } document.getElementById('emailResult').value = res.join('\n'); }
async function runEmailValidator() { const raw = document.getElementById('validInput').value; const emails = raw.split('\n').filter(e => e.trim()); const tbody = document.getElementById('validResult'); tbody.innerHTML = ''; for(let email of emails) { let domain = email.split('@')[1]; let isValid = false; try { let res = await fetch(`https://cloudflare-dns.com/dns-query?name=${domain}&type=MX`, { headers: { 'Accept': 'application/dns-json' } }); let data = await res.json(); if(data.Answer) isValid = true; } catch(e) {} tbody.innerHTML += `<tr><td>${email}</td><td>${isValid ? '<span class="status-valid">MX Found</span>' : '<span class="status-invalid">No MX</span>'}</td><td>${isValid ? 'Valid' : 'Invalid'}</td></tr>`; } }
function runNumberGenerator() { const country = document.getElementById('numCountry').value; const qty = document.getElementById('numQty').value; const conf = TOOLS_DATA.number[country]; let res = []; for(let i=0; i<qty; i++) res.push(`${conf.code}${rnd(conf.prefixes)}${Math.floor(Math.random()*10000000)}`); document.getElementById('numResult').value = res.join('\n'); }
function runAddressGenerator() { const country = document.getElementById('addrCountry').value; const qty = document.getElementById('addrQty').value; const conf = TOOLS_DATA.address[country]; const div = document.getElementById('addrResult'); div.innerHTML = ''; for(let i=0; i<qty; i++) { let st = rnd(Object.keys(conf.states)); let city = rnd(conf.states[st]); let zip = conf.zip.replace(/#/g, ()=>Math.floor(Math.random()*10)).replace(/\?/g, ()=>"ABC"[Math.floor(Math.random()*3)]); div.innerHTML += `<div class="p-2 bg-white/5 rounded border border-white/5">${Math.floor(Math.random()*999)} ${rnd(TOOLS_DATA.streets)}, ${city}, ${st} ${zip}</div>`; } }

// Auth Functions
function showSection(sectionId) { if(sectionId === 'dashboard' && isLoggedIn) { document.getElementById('home-section').classList.add('hidden'); document.getElementById('dashboard-section').classList.remove('hidden'); window.scrollTo(0,0); } }
function scrollToPricing() { document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' }); }
function openAuthModal(planInfo = 'Free') { if(isLoggedIn) return; document.getElementById('authModal').classList.remove('hidden'); document.getElementById('selectedPlan').value = planInfo; if (planInfo !== 'Free') switchTab('register'); else switchTab('login'); }
function closeAuthModal() { document.getElementById('authModal').classList.add('hidden'); document.getElementById('authMessage').classList.add('hidden'); }
function switchTab(tab) { const loginForm = document.getElementById('loginForm'); const registerForm = document.getElementById('registerForm'); const tabLogin = document.getElementById('tabLogin'); const tabRegister = document.getElementById('tabRegister'); if (tab === 'login') { loginForm.classList.remove('hidden'); registerForm.classList.add('hidden'); tabLogin.className = "flex-1 py-4 text-sm font-bold text-white border-b-2 border-purple-500 bg-white/5"; tabRegister.className = "flex-1 py-4 text-sm font-bold text-gray-400 hover:text-white"; } else { loginForm.classList.add('hidden'); registerForm.classList.remove('hidden'); tabRegister.className = "flex-1 py-4 text-sm font-bold text-white border-b-2 border-purple-500 bg-white/5"; tabLogin.className = "flex-1 py-4 text-sm font-bold text-gray-400 hover:text-white"; } }
function handleAuth(event, action) { event.preventDefault(); const form = event.target; const formData = new FormData(form); const msgDiv = document.getElementById('authMessage'); const btn = form.querySelector('button[type="submit"]'); const originalText = btn.innerText; btn.innerText = "Processing..."; btn.disabled = true; msgDiv.classList.add('hidden'); const data = new URLSearchParams(); data.append('action', action); for (const pair of formData) data.append(pair[0], pair[1]); fetch(CONFIG.authScriptURL, { method: 'POST', body: data }).then(res => res.json()).then(result => { msgDiv.classList.remove('hidden'); if (result.result === 'success') { msgDiv.className = "px-8 pb-6 text-center text-xs font-bold text-green-400"; msgDiv.innerText = result.message; if (action === 'login') { const userData = { isLoggedIn: true, name: result.userData?.name, email: result.userData?.email, plan: result.userData?.plan || "Free" }; localStorage.setItem('proToolsUser', JSON.stringify(userData)); setTimeout(() => { closeAuthModal(); location.reload(); }, 1000); } else { form.reset(); setTimeout(() => { switchTab('login'); msgDiv.innerText = "Payment Sent! Please Login."; }, 2000); } } else { msgDiv.className = "px-8 pb-6 text-center text-xs font-bold text-red-400"; msgDiv.innerText = result.message; } }).catch(err => { msgDiv.innerText = "Connection Failed."; }).finally(() => { btn.innerText = originalText; btn.disabled = false; }); }
function logout() { localStorage.removeItem('proToolsUser'); location.reload(); }