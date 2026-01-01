
let data=[],i=0,b=0;
let stat={c:0,w:0,e:0};
const ranges=[[0,40],[40,80],[80,120],[120,160],[160,200],[200,250]];

fetch('questions.json').then(r=>r.json()).then(d=>{data=d;show();});

function show(){
 let [s,e]=ranges[b];
 if(i< s) i=s;
 if(i>=e){
  document.getElementById('result').innerText =
   `Результат партии:
   Правильных: ${stat.c}
   Неправильных: ${stat.w}
   Неотвеченных: ${stat.e}`;
  return;
 }
 let q=data[i];
 document.getElementById('title').innerText=`Партия ${b+1} | Вопрос ${i+1}`;
 document.getElementById('question').innerText=q.question;
 let o=document.getElementById('options'); o.innerHTML='';
 q.options.forEach((t,idx)=>{
  let d=document.createElement('div');
  d.className='option'; d.innerText=t;
  d.onclick=()=>answer(idx);
  o.appendChild(d);
 });
}

function answer(x){
 let q=data[i];
 let opts=document.querySelectorAll('.option');
 opts.forEach((o,idx)=>{
  if(idx===q.correct) o.classList.add('correct');
  if(idx===x && x!==q.correct) o.classList.add('wrong');
 });
 if(x===q.correct) stat.c++; else stat.w++;
 setTimeout(()=>{i++;show();},700);
}

function nextBatch(){b++;stat={c:0,w:0,e:0};i=ranges[b][0];show();}
function restart(){b=0;i=0;stat={c:0,w:0,e:0};show();}
function finish(){alert('Тест завершён');}
