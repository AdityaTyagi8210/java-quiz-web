// Simple quiz app: loads questions from questions.json in same folder
let questions = [];
let current = 0;
let score = 0;
let selectedCount = 0;
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const quitBtn = document.getElementById('quitBtn');
const restartBtn = document.getElementById('restartBtn');
const totalCount = document.getElementById('total-count');
const numQ = document.getElementById('numQ');

async function load() {
  try{
    const res = await fetch('questions.json');
    questions = await res.json();
    totalCount.textContent = questions.length;
  }catch(e){
    console.error('Failed to load questions', e);
    totalCount.textContent = '0';
  }
}

function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
  }
}

function startQuiz(){
  const take = Math.min(Number(numQ.value)||10, questions.length);
  quizState = questions.slice(0);
  shuffle(quizState);
  quizState = quizState.slice(0,take);
  current = 0; score = 0; selectedCount = 0;
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  document.getElementById('result').classList.add('hidden');
  document.getElementById('total').textContent = take;
  document.getElementById('current').textContent = 1;
  document.getElementById('scoreVal').textContent = 0;
  renderQuestion();
}

function renderQuestion(){
  const q = quizState[current];
  document.getElementById('qText').textContent = q.question;
  const options = document.getElementById('options');
  options.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const li = document.createElement('li');
    li.tabIndex = 0;
    li.textContent = opt;
    li.dataset.idx = idx;
    li.addEventListener('click', () => selectOption(li, idx));
    options.appendChild(li);
  });
  nextBtn.disabled = true;
}

function selectOption(li, idx){
  if(nextBtn.disabled===false && li.classList.contains('selected')) return; // already answered
  const q = quizState[current];
  const lis = Array.from(document.querySelectorAll('#options li'));
  lis.forEach(node=>{node.classList.remove('selected')});
  li.classList.add('selected');
  // mark correct/incorrect
  lis.forEach(node=>{node.classList.remove('correct','incorrect')});
  const correctIdx = q.answer;
  if(idx===correctIdx){
    li.classList.add('correct'); score++;
  } else {
    li.classList.add('incorrect');
    // highlight correct
    const correctLi = lis.find(n=>Number(n.dataset.idx)===correctIdx);
    if(correctLi) correctLi.classList.add('correct');
  }
  selectedCount++;
  document.getElementById('scoreVal').textContent = score;
  nextBtn.disabled = false;
}

nextBtn.addEventListener('click', ()=>{
  current++;
  if(current >= quizState.length){
    showResult(); return;
  }
  document.getElementById('current').textContent = current+1;
  renderQuestion();
});

quitBtn.addEventListener('click', ()=>{
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('start-screen').classList.remove('hidden');
});

restartBtn && restartBtn.addEventListener('click', ()=>{
  document.getElementById('start-screen').classList.remove('hidden');
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('result').classList.add('hidden');
});

function showResult(){
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('finalScore').textContent = score;
  document.getElementById('finalTotal').textContent = quizState.length;
}

startBtn.addEventListener('click', startQuiz);

window.addEventListener('load', load);
