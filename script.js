const load = k => JSON.parse(localStorage.getItem(k)) || [];
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let animals = load('animals');
let feeds = load('feeds');
let expenses = load('expenses');

function render() {
  const aList = document.getElementById('animalList');
  aList.innerHTML = '';
  animals.forEach((a, i) => {
    aList.innerHTML += `<li><span>${a.name} (${a.type}) - Output: ${a.output}</span><button onclick="del('animals',${i})">X</button></li>`;
  });

  const fList = document.getElementById('feedList');
  fList.innerHTML = '';
  feeds.forEach((f, i) => {
    fList.innerHTML += `<li><span>${f.animal} - ${f.feed} at ${f.time}</span><button onclick="del('feeds',${i})">X</button></li>`;
  });

  const eList = document.getElementById('expenseList');
  eList.innerHTML = '';
  expenses.forEach((e, i) => {
    eList.innerHTML += `<li><span>${e.title} - ₹${e.amount} (${e.date})</span><button onclick="del('expenses',${i})">X</button></li>`;
  });

  document.getElementById('totalAnimals').textContent = animals.length;
  document.getElementById('totalFeed').textContent = feeds.length;
  document.getElementById('totalExpense').textContent =
    '₹' + expenses.reduce((s, e) => s + Number(e.amount), 0);
}

function del(type, i) {
  if (type === 'animals') { animals.splice(i, 1); save('animals', animals); }
  if (type === 'feeds') { feeds.splice(i, 1); save('feeds', feeds); }
  if (type === 'expenses') { expenses.splice(i, 1); save('expenses', expenses); }
  render();
}

document.getElementById('animalForm').addEventListener('submit', e => {
  e.preventDefault();
  animals.push({
    name: animalName.value,
    type: animalType.value,
    output: milk.value || 0
  });
  save('animals', animals);
  e.target.reset();
  render();
});

document.getElementById('feedForm').addEventListener('submit', e => {
  e.preventDefault();
  feeds.push({ animal: feedAnimal.value, feed: feedType.value, time: feedTime.value });
  save('feeds', feeds);
  e.target.reset();
  render();
});

document.getElementById('expenseForm').addEventListener('submit', e => {
  e.preventDefault();
  expenses.push({ title: expTitle.value, amount: expAmount.value, date: expDate.value });
  save('expenses', expenses);
  e.target.reset();
  render();
});

render();