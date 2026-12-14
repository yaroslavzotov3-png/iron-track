const $ = s => document.querySelector(s);
const catalog = [
 ["Жим штанги лёжа","Грудь · трицепс","Опускай штангу подконтрольно к нижней части груди. Лопатки сведены и прижаты к скамье, стопы устойчиво стоят на полу. Не отбивай штангу от груди.","🏋️"],
 ["Приседания со штангой","Ноги · ягодицы","Напряги корпус, держи спину нейтрально. Колени направляй по линии носков, опускайся под контролем на комфортную глубину.","🦵"],
 ["Становая тяга","Спина · ноги","Держи штангу близко к ногам, спину нейтрально, напряги корпус. Поднимайся за счёт разгибания ног и таза, не округляй поясницу.","⚡"],
 ["Подтягивания","Спина · бицепс","Начинай из контролируемого виса, опускай плечи от ушей. Подтягивайся без раскачки, опускайся плавно.","↗"],
 ["Тяга верхнего блока","Спина","Слегка отклони корпус, тяни рукоять к верхней части груди. Не дёргай вес и не запрокидывай голову.","⬇"],
 ["Жим гантелей сидя","Плечи · трицепс","Напряги пресс, не прогибай поясницу. Выжимай гантели вверх по комфортной траектории, не сталкивая их резко.","💪"],
 ["Разгибание рук на блоке","Трицепс","Прижми локти к корпусу и разгибай руки без раскачки плечами. Возвращай рукоять медленно.","🔻"],
 ["Сгибание рук с гантелями","Бицепс","Держи локти рядом с корпусом. Поднимай гантели без раскачки, опускай медленно и подконтрольно.","💪"],
 ["Румынская тяга","Задняя поверхность бедра","Отводи таз назад с небольшим сгибанием коленей. Держи штангу близко к ногам и сохраняй нейтральную спину.","↘"],
 ["Жим ногами","Ноги","Поставь стопы устойчиво. Опускай платформу до комфортной глубины, не отрывая таз и поясницу от спинки.","🦿"],
 ["Подъёмы на носки","Икры","Поднимайся на носки с полной амплитудой, задержись наверху и медленно опускай пятки.","⬆"],
 ["Планка","Пресс","Локти под плечами, корпус ровный. Напряги живот и ягодицы, не провисай в пояснице.","▰"]
];
const today = new Date().toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"});
$("#todayLabel").textContent = today.charAt(0).toUpperCase()+today.slice(1);
let data = JSON.parse(localStorage.getItem("ironTrack") || '{"profile":{},"workouts":[],"current":[]}');
let activeExercise = null;
const save = () => localStorage.setItem("ironTrack",JSON.stringify(data));
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function go(tab){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===tab));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));if(tab==="achievements")renderAchievements();window.scrollTo(0,0)}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
function renderWorkout(){
 $("#exerciseCount").textContent=data.current.length;
 $("#setCount").textContent=data.current.reduce((n,e)=>n+e.sets.length,0);
 $("#volumeCount").textContent=Math.round(data.current.reduce((n,e)=>n+e.sets.reduce((s,x)=>s+x.weight*x.reps,0),0)).toLocaleString("ru-RU");
 const root=$("#exerciseList");
 if(!data.current.length){root.innerHTML='<div class="empty">Пока нет упражнений.<br>Нажми «Добавить», чтобы начать тренировку.</div>';return}
 root.innerHTML=data.current.map((e,i)=>`<article class="exercise-card"><div class="exercise-main"><div class="exercise-thumb">${e.icon}</div><div class="exercise-info"><b>${esc(e.name)}</b><small>${esc(e.group)} · ${e.sets.length} подходов</small></div><div class="exercise-actions"><button class="mini-btn" data-demo="${i}">Техника</button><button class="mini-btn" data-set="${i}">+ Подход</button></div></div>${e.sets.length?`<div class="set-list">${e.sets.map((s,j)=>`<div class="set-row"><span>${j+1} подход${s.rpe?` · RPE ${s.rpe}`:""}</span><span>${s.weight} кг × ${s.reps}</span></div>`).join("")}</div>`:""}</article>`).join("");
 root.querySelectorAll("[data-set]").forEach(b=>b.addEventListener("click",()=>openSet(+b.dataset.set)));
 root.querySelectorAll("[data-demo]").forEach(b=>b.addEventListener("click",()=>showDemo(data.current[+b.dataset.demo])));
}
function showDemo(ex){$("#demoTitle").textContent=ex.name;$("#demoText").textContent=ex.technique;$("#exerciseDemo").querySelector(".demo-figure").textContent=ex.icon;$("#exerciseDialog").showModal()}
function openSet(i){activeExercise=i;const ex=data.current[i];$("#setDialogTitle").textContent=ex.name;const prev=ex.sets.at(-1);$("#setWeight").value=prev?.weight??(ex.sets.length?0:"");$("#setReps").value=prev?.reps??"";$("#setRpe").value="";$("#setDialog").showModal()}
$("#saveSet").addEventListener("click",e=>{e.preventDefault();const weight=Number($("#setWeight").value),reps=Number($("#setReps").value);if(!Number.isFinite(weight)||weight<0||!Number.isInteger(reps)||reps<1)return;data.current[activeExercise].sets.push({weight,reps,rpe:$("#setRpe").value?Number($("#setRpe").value):null});save();$("#setDialog").close();renderWorkout()});
$("#addExercise").onclick=()=>{const sel=$("#exerciseSelect");sel.innerHTML=catalog.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join("");sel.onchange=()=>updateDemo(+sel.value);updateDemo(0);$("#exerciseDialog").showModal()};
function updateDemo(i){const x=catalog[i];$("#demoTitle").textContent=x[0];$("#demoText").textContent=x[2];$("#exerciseDemo .demo-figure").textContent=x[3]}
$("#confirmExercise").addEventListener("click",e=>{e.preventDefault();const x=catalog[+$("#exerciseSelect").value];if(!data.current.some(a=>a.name===x[0]))data.current.push({name:x[0],group:x[1],technique:x[2],icon:x[3],sets:[]});save();$("#exerciseDialog").close();renderWorkout()});
$("#finishWorkout").onclick=()=>{if(!data.current.length)return alert("Добавь хотя бы одно упражнение.");const sets=data.current.reduce((n,e)=>n+e.sets.length,0);if(!sets)return alert("Сначала запиши хотя бы один подход.");data.workouts.push({date:new Date().toISOString(),exercises:data.current});data.current=[];save();renderWorkout();renderAchievements();alert("Тренировка сохранена. Отличная работа!");};
function renderAchievements(){
 const all=[...data.workouts,...(data.current.some(e=>e.sets.length)?[{date:new Date().toISOString(),exercises:data.current}]:[])];
 const flat=all.flatMap(w=>w.exercises.flatMap(e=>e.sets.map(s=>({...s,name:e.name,date:w.date}))));
 $("#workoutCount").textContent=data.workouts.length;
 $("#totalSets").textContent=flat.length;
 $("#bestLift").textContent=flat.length?Math.max(...flat.map(s=>s.weight))+" кг":"—";
 const latest={};flat.forEach(s=>{if(!latest[s.name]||new Date(s.date)>new Date(latest[s.name].date))latest[s.name]=s});
 const list=Object.values(latest).sort((a,b)=>new Date(b.date)-new Date(a.date));
 $("#progressList").innerHTML=list.length?list.map(s=>`<div class="progress-item"><div><b>${esc(s.name)}</b><small>${new Date(s.date).toLocaleDateString("ru-RU")} · ${s.reps} повторений</small></div><strong>${s.weight} кг</strong></div>`).join(""):'<p class="muted">Здесь появятся твои результаты после сохранения тренировок.</p>';
}
function profile(){return {name:$("#profileName").value,bodyWeight:$("#bodyWeight").value,height:$("#height").value,goal:$("#goal").value}}
function loadProfile(){const p=data.profile||{};$("#profileName").value=p.name||"";$("#bodyWeight").value=p.bodyWeight||"";$("#height").value=p.height||"";$("#goal").value=p.goal||"Набор мышечной массы"}
$("#saveSettings").onclick=()=>{data.profile=profile();save();alert("Профиль сохранён.")};
$("#exportData").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="iron-track-backup.json";a.click();URL.revokeObjectURL(a.href)};
function addBubble(text,who){const el=document.createElement("div");el.className="bubble "+who;el.textContent=text;$("#chatMessages").append(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight}
function localCoachReply(message){
 const q=message.toLowerCase();
 const workouts=data.workouts||[];
 const all=workouts.flatMap(w=>(w.exercises||[]).flatMap(e=>(e.sets||[]).map(s=>({...s,name:e.name,date:w.date}))));
 if(/прогресс|анализ|статистик/.test(q)){
   if(!all.length)return "Пока у меня мало данных для анализа. Запиши несколько тренировок, и я смогу сравнить рабочие веса, повторения и объём.";
   const byName={};all.forEach(s=>(byName[s.name]??=[]).push(s));
   const lines=Object.entries(byName).map(([name,sets])=>{
     const recent=sets.slice(-3), best=Math.max(...sets.map(s=>s.weight));
     return `${name}: лучший записанный вес ${best} кг; последние подходы: ${recent.map(s=>`${s.weight}×${s.reps}`).join(", ")}.`;
   });
   return "Вот что видно по твоим записям:\n"+lines.join("\n")+"\n\nСравнивай одинаковые упражнения при похожей технике и самочувствии. Для более точного совета записывай также RPE и запас повторений.";
 }
 if(/вес|увелич|прибав|тяжел|легче|остав/.test(q)){
   if(!all.length)return "Пока нет истории подходов, поэтому не буду угадывать рабочий вес. Добавь упражнение и запиши вес, повторения и RPE (насколько тяжело было).";
   const lastBy={};all.forEach(s=>{if(!lastBy[s.name]||new Date(s.date)>new Date(lastBy[s.name].date))lastBy[s.name]=s;});
   const lines=Object.entries(lastBy).map(([name,s])=>{
     let advice="пока оставь этот вес и попробуй улучшить качество повторений";
     if(s.rpe!==null&&s.rpe!==undefined){
       if(s.rpe<=7&&s.reps>=8)advice="если техника стабильна, можно осторожно попробовать небольшую прибавку";
       else if(s.rpe>=9)advice="не увеличивай вес; при необходимости немного снизь его";
       else advice="сохрани вес и оцени самочувствие на следующей тренировке";
     } else if(s.reps>=12) advice="если это верхняя граница твоего диапазона и техника уверенная, можно рассмотреть небольшой шаг вверх";
     return `${name}: ${s.weight} кг × ${s.reps} — ${advice}.`;
   });
   return "По последним сохранённым подходам:\n"+lines.join("\n")+"\n\nЭто ориентир, а не команда. Не повышай вес, если техника ухудшается, есть боль или сильная усталость. Для более точной оценки отмечай RPE.";
 }
 if(/боль|болит|травм|головокруж|груд/.test(q)){
   return "Не тренируйся через резкую или необычную боль. Прекрати упражнение; при боли в груди, обмороке, выраженной одышке или сильном головокружении нужна срочная медицинская помощь. Я не могу диагностировать травмы.";
 }
 if(/жим|присед|станов|техник|как делать/.test(q)){
   const found=catalog.find(x=>q.includes(x[0].toLowerCase().split(" ")[0]));
   return found?`${found[0]} — подсказки по технике:\n${found[2]}\n\nНачинай с контролируемого веса. Если техника распадается, снизь нагрузку.`:"Напиши точное название упражнения — я покажу сохранённую подсказку по технике из каталога.";
 }
 return "Я встроенный тренер IRON TRACK. Могу анализировать записанный прогресс, подсказать ориентир по рабочему весу и напомнить базовые принципы техники. Для точных рекомендаций записывай подходы и RPE. Что хочешь разобрать: прогресс или выбор веса?";
}
function askCoach(message){
 if(!message.trim())return;
 addBubble(message,"user");$("#coachInput").value="";
 $("#apiStatus").textContent="Локальный тренер анализирует твои записи.";
 const answer=localCoachReply(message);
 setTimeout(()=>{addBubble(answer,"ai");$("#apiStatus").textContent="Работает бесплатно, без API и регистрации."},180);
}
$("#coachForm").onsubmit=e=>{e.preventDefault();askCoach($("#coachInput").value)};
document.querySelectorAll("[data-prompt]").forEach(b=>b.onclick=()=>askCoach(b.dataset.prompt));
loadProfile();renderWorkout();renderAchievements();
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});
