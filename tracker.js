// ====== VARIABLES ======
let budget = 0;
let expense = 0;

let categoryData = {
  Food: 0,
  Travel: 0,
  Shopping: 0,
  Other: 0
};

let weeklyData = [0, 0, 0, 0, 0, 0, 0];
let transactions = []; // store transactions for history

// ====== LOAD DATA FROM LOCAL STORAGE ======
window.onload = function() {
  if(localStorage.getItem("budget")) budget = Number(localStorage.getItem("budget"));
  if(localStorage.getItem("expense")) expense = Number(localStorage.getItem("expense"));
  if(localStorage.getItem("categoryData")) categoryData = JSON.parse(localStorage.getItem("categoryData"));
  if(localStorage.getItem("weeklyData")) weeklyData = JSON.parse(localStorage.getItem("weeklyData"));
  if(localStorage.getItem("transactions")) transactions = JSON.parse(localStorage.getItem("transactions"));

  document.getElementById("budget").innerText = budget;
  document.getElementById("expense").innerText = expense;
  document.getElementById("remaining").innerText = budget - expense;

  // restore transaction table
  transactions.forEach(tx => addTransactionRow(tx));

  // update charts
  barChart.data.datasets[1].data = weeklyData;
  barChart.update();

  donutChart.data.datasets[0].data = Object.values(categoryData);
  donutChart.update();

  updateAdvice();
}

// ====== BAR CHART ======
const barChart = new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [
      { data:[3000,3000,3000,3000,3000,3000,3000], backgroundColor:"#eee", borderRadius:20 },
      { data:weeklyData, backgroundColor:"#4a6cf7", borderRadius:20 }
    ]
  },
  options:{ plugins:{legend:{display:false}} }
});

// ====== DONUT CHART ======
const donutChart = new Chart(document.getElementById('donutChart'), {
  type:'doughnut',
  data:{
    labels:Object.keys(categoryData),
    datasets:[{
      data:Object.values(categoryData),
      backgroundColor:["#facc15","#22c55e","#3b82f6","#ef4444"]
    }]
  },
  options:{ cutout:"65%", plugins:{legend:{display:false}} }
});

// ====== SET BUDGET ======
function setBudget(){
  let val = Number(document.getElementById("budgetInput").value);
  if(!val) return;

  budget = val;
  document.getElementById("budget").innerText = budget;
  saveData();
  updateAdvice();
  document.getElementById("budgetInput").value = "";
}

// ====== ADD EXPENSE ======
function addExpense(){
  let amount = Number(document.getElementById("amount").value);
  let category = document.getElementById("category").value;

  if(amount <= 0) return alert("Enter valid amount");

  expense += amount;
  categoryData[category] += amount;

  let d = new Date().getDay();
  let i = d === 0 ? 6 : d-1; // Sunday fix
  weeklyData[i] += amount;

  // add transaction object
  let tx = {
    amount,
    category,
    date: new Date().toLocaleDateString()
  };
  transactions.push(tx);
  addTransactionRow(tx);

  // update charts
  barChart.data.datasets[1].data = weeklyData;
  barChart.update();

  donutChart.data.datasets[0].data = Object.values(categoryData);
  donutChart.update();

  saveData();
  updateAdvice();
  document.getElementById("amount").value = "";
}

// ====== ADD ROW IN TABLE ======
function addTransactionRow(tx){
  let table = document.getElementById("transactionList");
  let row = document.createElement("tr");
  row.innerHTML = `<td>${table.children.length+1}</td><td>₹${tx.amount}</td><td>${tx.category}</td><td>${tx.date}</td>`;
  table.appendChild(row);
}

// ====== UPDATE ADVICE + CATEGORY LIST ======
function updateAdvice(){
  let list = document.getElementById("categoryList");
  list.innerHTML = "";
  let colors=["#facc15","#22c55e","#3b82f6","#ef4444"];

  Object.keys(categoryData).forEach((c,i)=>{
    list.innerHTML += `
      <div class="category-item">
        <div><span class="dot" style="background:${colors[i]}"></span> ${c}</div>
        <div>₹${categoryData[c]}</div>
      </div>`;
  });

  let advice = document.getElementById("adviceText");
  if(budget===0) advice.innerText="Set your budget";
  else if(expense < budget*0.5) advice.innerText="Good control 💪";
  else if(expense < budget) advice.innerText="Careful ⚠️";
  else advice.innerText="Over budget 🚨";

  document.getElementById("expense").innerText = expense;
  document.getElementById("remaining").innerText = budget - expense;
}

// ====== SAVE DATA TO LOCAL STORAGE ======
function saveData(){
  localStorage.setItem("budget", budget);
  localStorage.setItem("expense", expense);
  localStorage.setItem("categoryData", JSON.stringify(categoryData));
  localStorage.setItem("weeklyData", JSON.stringify(weeklyData));
  localStorage.setItem("transactions", JSON.stringify(transactions));
}