const tg = window.Telegram.WebApp;
tg.expand();

let balance = 1000;

const items = [
  {name:"Common", chance:60, reward:100},
  {name:"Rare", chance:30, reward:300},
  {name:"Epic", chance:9, reward:800},
  {name:"Legendary", chance:1, reward:5000}
];

function updateBalance(){
  document.getElementById("balance").innerText = balance + " 💰";
}

function openCase(){
  if(balance < 200) return alert("Недостаточно монет");

  balance -= 200;

  const area = document.getElementById("gameArea");
  area.innerHTML = '<div class="case"></div>';

  setTimeout(()=>{
    const roll = Math.random()*100;
    let sum=0;

    for(const item of items){
      sum += item.chance;
      if(roll <= sum){
        balance += item.reward;
        area.innerHTML = `<h2>Выпало: ${item.name} +${item.reward}</h2>`;
        break;
      }
    }

    updateBalance();
  },1000);
}

function spinSlot(){
  const win = Math.random() < 0.4;

  if(win){
    balance += 500;
    alert("🎉 WIN +500");
  } else {
    balance -= 200;
    alert("❌ Lose -200");
  }

  updateBalance();
}

function buyCoins(){
  tg.showInvoice({
    title: "Пак монет",
    description: "5000 монет",
    currency: "XTR",
    prices: [{label:"coins", amount:100}]
  });
}

updateBalance();