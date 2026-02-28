const agents = {
    "JOKER": { img: "assets/JOKER (1).png", color: "#a855f7", spec: "VOLATILITY TRADING" },
    "SINGULARITY": { img: "assets/SINGULARITY (1).png", color: "#00d2ff", spec: "AI INFRASTRUCTURE" },
    "DEFI": { img: "assets/DEFI (1).png", color: "#22c55e", spec: "YIELD FARMING" },
    "BASE": { img: "assets/BASE(1).png", color: "#2563eb", spec: "BASE ECOSYSTEM" }
};

const questions = [
    { q: "MARKET STRATEGY?", opts: [{ t: "Ride the Chaos & Memes", a: "JOKER" }, { t: "Data-Driven & AI", a: "SINGULARITY" }, { t: "Staking & Yields", a: "DEFI" }, { t: "Onchain Exploration", a: "BASE" }]},
    { q: "RISK APPETITE?", opts: [{ t: "All or Nothing (100x)", a: "JOKER" }, { t: "Calculated Tech Bet", a: "SINGULARITY" }, { t: "Low Risk, High TVL", a: "DEFI" }, { t: "Early Adopter Alpha", a: "BASE" }]},
    { q: "PREFERRED TOOL?", opts: [{ t: "Telegram Snipers", a: "JOKER" }, { t: "Neural Networks", a: "SINGULARITY" }, { t: "Liquidity Pools", a: "DEFI" }, { t: "Layer 2 Bridges", a: "BASE" }]},
    { q: "END GOAL?", opts: [{ t: "Retire Overnight", a: "JOKER" }, { t: "The Singularity", a: "SINGULARITY" }, { t: "Passive Income", a: "DEFI" }, { t: "Mass Adoption", a: "BASE" }]},
    { q: "SOCIAL SIGNAL?", opts: [{ t: "Trending on X", a: "JOKER" }, { t: "GitHub Commits", a: "SINGULARITY" }, { t: "Protocol Revenue", a: "DEFI" }, { t: "Mint Numbers", a: "BASE" }]}
];

let step = 0;
let score = { JOKER: 0, SINGULARITY: 0, DEFI: 0, BASE: 0 };
let userHandle = "";

function startQuiz() {
    const inputField = document.getElementById("username");
    const errorMsg = document.getElementById("error-msg");
    let rawInput = inputField.value.trim();
    if (rawInput.startsWith("@")) rawInput = rawInput.substring(1);
    
    if (!rawInput) {
        alert("SYSTEM ERROR: Handle required.");
        return;
    }

    const storageKey = "flagship_vFinal_CenterFix_" + rawInput; 
    if (localStorage.getItem(storageKey)) {
        inputField.classList.add("input-error");
        errorMsg.innerText = `ERROR: @${rawInput} ALREADY MINTED.`;
        errorMsg.classList.remove("hidden");
        return;
    }

    userHandle = rawInput;
    inputField.classList.remove("input-error");
    errorMsg.classList.add("hidden");
    showView("view-quiz");
    loadQuestion();
}

function loadQuestion() {
    const q = questions[step];
    document.getElementById("q-text").innerText = q.q;
    document.getElementById("step-num").innerText = step + 1;
    const pct = ((step + 1) / questions.length) * 100;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    const grid = document.getElementById("q-options");
    grid.innerHTML = ""; 
    
    q.opts.forEach((opt) => {
        const btn = document.createElement("div");
        btn.className = "opt-btn";
        btn.innerHTML = `<span class="bracket">[</span> ${opt.t} <span class="bracket">]</span>`;
        btn.onclick = () => { 
            btn.classList.add("selected");
            setTimeout(() => { score[opt.a]++; nextStep(); }, 200);
        };
        grid.appendChild(btn);
    });
}

function nextStep() {
    step++;
    if (step < questions.length) loadQuestion();
    else triggerSlotMachine();
}

async function triggerSlotMachine() {
    showView("view-spin");
    const slotText = document.getElementById("slot-text");
    const agentNames = Object.keys(agents);
    const spinInterval = setInterval(() => {
        slotText.innerText = agentNames[Math.floor(Math.random() * agentNames.length)];
    }, 50);

    // --- RESET GLOBAL SERIAL LOGIC ---
    let globalId = "0002"; 
    
    try {
        // 1. Using fresh key 'flagship_final_v2' to bypass your previous 46 tests
        const response = await fetch('https://api.counterapi.dev/v1/flagship_final_v2/mints/up');
        const data = await response.json();
        
        if (data && data.count) {
            // 2. Adding 1 so the very first live user gets #0002
            let startingNumber = data.count + 1;
            globalId = startingNumber.toString().padStart(4, '0');
        }
    } catch (err) {
        globalId = "0002";
    }

    setTimeout(() => {
        clearInterval(spinInterval);
        const winner = Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b);
        slotText.innerText = winner;
        slotText.style.color = agents[winner].color;
        
        localStorage.setItem("flagship_vFinal_CenterFix_" + userHandle, "true");
        setTimeout(() => renderCard(winner, globalId), 800);
    }, 2500);
}

function renderCard(agentKey, id) {
    showView("view-card");
    const data = agents[agentKey];
    
    document.getElementById("card-id").innerText = `#${id}`;
    document.getElementById("card-agent-name").innerText = agentKey;
    document.getElementById("card-agent-name").style.color = data.color;
    document.getElementById("card-img").src = data.img;
    document.getElementById("card-user").innerText = `@${userHandle}`;
    document.getElementById("card-spec").innerText = data.spec;

    const bioTemplates = {
        "JOKER": `@${userHandle} exhibits chaotic trading patterns. High probability of meme-coin leverage and social-driven entry points.`,
        "SINGULARITY": `@${userHandle} prioritizes technological fundamentals. Portfolio weighted towards AI infrastructure and compute layers.`,
        "DEFI": `@${userHandle} is a yield maximizer. Capital efficiency and staking rewards are primary drivers.`,
        "BASE": `@${userHandle} is an ecosystem loyalist. Heavy on-chain footprint within the Base L2 network.`
    };
    document.getElementById("card-bio").innerText = bioTemplates[agentKey];

    const card = document.getElementById("final-card");
    card.style.borderColor = data.color;
    document.querySelector(".brand-tag").style.color = data.color;

    // SCROLL TO TOP FOR MOBILE UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function downloadCard() {
    const card = document.getElementById("final-card");
    const el = document.getElementById("capture-area");
    card.classList.add("download-mode");

    html2canvas(el, { backgroundColor: null, scale: 3, useCORS: true }).then(canvas => {
        const a = document.createElement("a");
        a.download = `Flagship_Agent_${userHandle}.png`;
        a.href = canvas.toDataURL("image/png");
        a.click();
        card.classList.remove("download-mode");
    });
}

function showView(id) {
    document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function restartSystem() {
    location.reload();
}

/**
 * NEW: SHARE TO X FUNCTION
 * Handles the lore-based caption and opens X Intent URL
 */
function shareToX() {
    // Grab current card data
    const agent = document.getElementById("card-agent-name").innerText;
    const serial = document.getElementById("card-id").innerText;
    
    // Lore-heavy unique caption
    const tweetText = `IDENTITY VERIFIED: [${agent}] STRATEGIST.\n\nPriority Access granted.\n\nSerial ${serial} is now active on the network.The fleet is growing. 🚩\n\nAre you in the system?\n\nGet yours here now: https://flagship-fyi-agent-profiler.vercel.app/\n\n@FlagshipFYI #Flagship #Base #Onchain`;
    
    // Encode for URL
    const encodedText = encodeURIComponent(tweetText);
    
    // Launch X
    const shareUrl = `https://x.com/intent/tweet?text=${encodedText}`;
    window.open(shareUrl, '_blank');
}