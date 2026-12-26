// ZZZ-U LIMITED - RED & BLACK - FIXED
const VALID_KEYS = ["ZZZ-U-2026","ZZZ-U-VIP","ZZZ-U-DEMO","ZZZU1234","ADMIN"];
let balance = 1000, isBotRunning = false, botInterval = null;
let totalWins = 0, totalLosses = 0, tradeCount = 0;

function unlockBot(){
  const input = document.getElementById("keyInput");
  const msg = document.getElementById("keyMsg");
  const key = input.value.trim().toUpperCase();
  if(!key){ msg.textContent="⚠️ Please enter a key"; msg.style.color="red"; return; }
  if(VALID_KEYS.includes(key)){
    localStorage.setItem("zzzu_unlocked","yes");
    localStorage.setItem("zzzu_key",key);
    document.getElementById("lockScreen").style.display="none";
    document.getElementById("dashboard").style.display="block";
    document.getElementById("welcomeMsg").textContent="Welcome back, "+key+" 👑";
    showToast("✅ ZZZ-U UNLOCKED!");
  } else {
    msg.textContent="❌ Invalid Key. Contact ZZZ-U for a valid key.";
    msg.style.color="red";
  }
}

function buyKey(){
  // CHANGE THIS NUMBER TO YOURS
  window.open("https://wa.me/27700000000?text=Hi%20ZZZ-U%20I%20want%20to%20buy%20a%20key","_blank");
}

window.onload = function(){
  if(localStorage.getItem("zzzu_unlocked")==="yes"){
    document.getElementById("lockScreen").style.display="none";
    document.getElementById("dashboard").style.display="block";
  }
  updateUI();
};

function lockBot(){ localStorage.removeItem("zzzu_unlocked"); location.reload(); }

function startBot(){
  if(isBotRunning) return;
  isBotRunning=true;
  document.getElementById("botStatus").textContent="🟢 BOT RUNNING...";
  document.getElementById("botStatus").style.color="#00ff88";
  botInterval=setInterval(placeTrade,5000);
  showToast("Bot Started 🚀");
}
function stopBot(){
  isBotRunning=false; clearInterval(botInterval);
  document.getElementById("botStatus").textContent="🔴 BOT STOPPED";
  document.getElementById("botStatus").style.color="red";
}
function placeTrade(){
  const pair = document.getElementById("pairSelect").value;
  const stake = parseFloat(document.getElementById("stakeInput").value || 10);
  const direction = Math.random()>0.5 ? "BUY 🟢" : "SELL 🔴";
  tradeCount++;
  const isWin = Math.random()<0.65;
  const profit = isWin ? stake*0.85 : -stake;
  balance+=profit;
  if(isWin) totalWins++; else totalLosses++;
  const list=document.getElementById("historyList");
  const div=document.createElement("div");
  div.className="trade-item";
  div.innerHTML=`<span>${pair} - ${direction}</span><span style="color:${isWin?'#00ff88':'red'}">${isWin?'+':''}$${profit.toFixed(2)}</span>`;
  list.prepend(div);
  updateUI();
}
function updateUI(){
  document.getElementById("balance").textContent="$"+balance.toFixed(2);
  document.getElementById("wins").textContent=totalWins;
  document.getElementById("losses").textContent=totalLosses;
  document.getElementById("trades").textContent=tradeCount;
}
function showToast(t){
  const d=document.createElement("div");
  d.textContent=t;
  d.style.cssText="position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#ff0000;color:#fff;padding:10px 20px;border-radius:20px;z-index:9999;font-weight:bold";
  document.body.appendChild(d); setTimeout(()=>d.remove(),2500);
}
window.unlockBot=unlockBot; window.startBot=startBot; window.stopBot=stopBot; window.lockBot=lockBot; window.placeTrade=placeTrade; window.buyKey=buyKey;
