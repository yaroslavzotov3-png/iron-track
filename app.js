const $ = s => document.querySelector(s);
const catalog = [
  ["Жим штанги лёжа","Грудь · трицепс","Опускай штангу подконтрольно к нижней части груди. Лопатки сведены, стопы устойчивы, не отбивай штангу.","🏋️","Грудь"],
  ["Жим гантелей лёжа","Грудь · трицепс","Опускай гантели по комфортной траектории до уровня груди. Запястья держи над локтями, не сталкивай гантели резко.","🏋️","Грудь"],
  ["Жим гантелей на наклонной скамье","Верх груди · трицепс","Установи небольшой наклон скамьи. Опускай гантели контролируемо, не переразгибай поясницу.","↗","Грудь"],
  ["Жим штанги на наклонной скамье","Верх груди · трицепс","Сведи лопатки, устойчиво поставь стопы. Опускай гриф к верхней части груди без отбива.","↗","Грудь"],
  ["Сведение рук в кроссовере","Грудь","Сохраняй лёгкий сгиб локтей. Своди руки перед корпусом, не превращая движение в толчок.","➰","Грудь"],
  ["Разведение гантелей лёжа","Грудь","Слегка согни локти и опускай руки до комфортного растяжения. Не используй чрезмерный вес.","↔","Грудь"],
  ["Отжимания от пола","Грудь · трицепс","Держи корпус прямым, опускайся подконтрольно. Локти направляй примерно под углом 30–60 градусов к корпусу.","⬇","Грудь"],
  ["Подтягивания","Спина · бицепс","Начинай из контролируемого виса, опускай плечи от ушей. Подтягивайся без раскачки.","↗","Спина"],
  ["Тяга верхнего блока","Спина","Тяни рукоять к верхней части груди, не дёргай вес и не запрокидывай голову.","⬇","Спина"],
  ["Тяга горизонтального блока","Спина","Сохраняй нейтральную спину. Тяни рукоять к поясу, своди лопатки без рывка корпусом.","↔","Спина"],
  ["Тяга штанги в наклоне","Спина · бицепс","Наклонись с нейтральной спиной, напряги корпус. Тяни гриф к нижней части живота.","↘","Спина"],
  ["Тяга гантели одной рукой","Спина","Упрись свободной рукой в опору. Тяни гантель к тазу, не разворачивай корпус.","💪","Спина"],
  ["Тяга Т-грифа","Спина","Удерживай корпус устойчиво и тяни рукоять к себе без рывков.","↗","Спина"],
  ["Становая тяга","Спина · ноги","Держи штангу близко к ногам, спину нейтрально, корпус напряжённым. Не округляй поясницу.","⚡","Спина"],
  ["Гиперэкстензия","Разгибатели спины · ягодицы","Двигайся в тазобедренных суставах, не переразгибай поясницу в верхней точке.","↗","Спина"],
  ["Приседания со штангой","Квадрицепсы · ягодицы","Напряги корпус, держи спину нейтрально. Колени направляй по линии носков, глубина — комфортная.","🦵","Ноги"],
  ["Фронтальные приседания","Квадрицепсы","Держи корпус вертикальнее, локти направляй вперёд. Не теряй устойчивость стоп.","🦵","Ноги"],
  ["Жим ногами","Ноги","Поставь стопы устойчиво. Опускай платформу до комфортной глубины, не отрывая таз от спинки.","🦿","Ноги"],
  ["Румынская тяга","Бицепс бедра · ягодицы","Отводи таз назад с небольшим сгибанием коленей. Держи снаряд близко к ногам и спину нейтрально.","↘","Ноги"],
  ["Сгибание ног в тренажёре","Бицепс бедра","Сгибай ноги плавно, не отрывай таз от опоры и контролируй возвращение.","🦵","Ноги"],
  ["Разгибание ног в тренажёре","Квадрицепсы","Разгибай колени плавно, не бросай вес вниз и не используй рывок.","🦵","Ноги"],
  ["Выпады с гантелями","Ноги · ягодицы","Сделай контролируемый шаг, держи корпус устойчиво, колено направляй по линии стопы.","🚶","Ноги"],
  ["Болгарские приседания","Ноги · ягодицы","Заднюю ногу поставь на опору. Опускайся плавно, сохраняя равновесие и контроль колена.","🦵","Ноги"],
  ["Подъёмы на носки стоя","Икры","Поднимайся с полной комфортной амплитудой, задержись наверху и медленно опускай пятки.","⬆","Ноги"],
  ["Жим штанги стоя","Плечи · трицепс","Напряги ягодицы и пресс, не прогибай поясницу. Выжимай гриф вверх по устойчивой траектории.","💪","Плечи"],
  ["Жим гантелей сидя","Плечи · трицепс","Напряги пресс, не прогибай поясницу. Выжимай гантели вверх по комфортной траектории.","💪","Плечи"],
  ["Махи гантелями в стороны","Средняя дельта","Поднимай локти в стороны до комфортной высоты. Не раскачивай корпус и не задирай плечи.","↔","Плечи"],
  ["Разведение гантелей в наклоне","Задняя дельта","Наклони корпус с нейтральной спиной и разводи руки в стороны без рывка.","↗","Плечи"],
  ["Тяга каната к лицу","Задняя дельта · верх спины","Тяни канат к уровню лица, разводя кисти. Не прогибайся и не поднимай плечи к ушам.","➰","Плечи"],
  ["Шраги с гантелями","Трапеции","Поднимай плечи вверх без вращения. Задержись на мгновение и опускай подконтрольно.","⬆","Плечи"],
  ["Сгибание рук со штангой","Бицепс","Держи локти рядом с корпусом. Поднимай штангу без раскачки, опускай медленно.","💪","Руки"],
  ["Сгибание рук с гантелями","Бицепс","Держи локти рядом с корпусом. Не раскачивайся и контролируй опускание.","💪","Руки"],
  ["Молотковые сгибания","Бицепс · предплечья","Держи гантели нейтральным хватом. Сгибай руки без движения плечами.","🔨","Руки"],
  ["Разгибание рук на блоке","Трицепс","Прижми локти к корпусу и разгибай руки без раскачки плечами.","🔻","Руки"],
  ["Французский жим","Трицепс","Двигай предплечьями, сохраняя плечи стабильными. Выбирай вес без дискомфорта в локтях.","🔻","Руки"],
  ["Разгибание руки с гантелью из-за головы","Трицепс","Держи плечо устойчиво и выполняй движение плавно, без чрезмерного растяжения.","💪","Руки"],
  ["Скручивания","Пресс","Поднимай верх спины за счёт мышц живота, не тяни голову руками.","▰","Пресс"],
  ["Подъём ног в висе","Пресс","Поднимай колени или ноги без раскачки. Контролируй опускание.","⬆","Пресс"],
  ["Планка","Пресс","Локти под плечами, корпус ровный. Напряги живот и ягодицы, не провисай в пояснице.","▰","Пресс"],
  ["Подъём коленей в упоре","Пресс","Сохраняй корпус устойчивым и поднимай колени без раскачивания.","⬆","Пресс"]
];
const today = new Date().toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"});
$("#todayLabel").textContent = today.charAt(0).toUpperCase()+today.slice(1);
let data;
try { data = JSON.parse(localStorage.getItem("ironTrack") || '{"profile":{},"workouts":[],"current":[]}'); } catch { data={profile:{},workouts:[],current:[]}; }
data.profile ||= {}; data.workouts ||= []; data.current ||= [];
let activeExercise = null;
const save = () => localStorage.setItem("ironTrack",JSON.stringify(data));
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allSets = () => data.workouts.flatMap(w=>(w.exercises||[]).flatMap(e=>(e.sets||[]).map(s=>({...s,name:e.name,group:e.group,date:w.date}))));
function go(tab){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===tab));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));if(tab==="achievements")renderAchievements();window.scrollTo(0,0)}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
function recommendation(sets){
 if(!sets?.length)return {title:"Пока нет данных",text:"Запиши несколько рабочих подходов, чтобы получить рекомендацию.",kind:"neutral"};
 const recent=sets.slice(-4), last=recent[recent.length-1], avgRpe=recent.filter(s=>s.rpe!=null).reduce((a,s)=>a+s.rpe,0)/(recent.filter(s=>s.rpe!=null).length||1);
 const lowReps=recent.some(s=>s.reps<6), highReps=recent.every(s=>s.reps>=10), allEasy=recent.length>=2&&recent.every(s=>(s.rpe==null||s.rpe<=8)&&s.reps>=8);
 if(recent.some(s=>s.rpe>=9.5)||lowReps){return {title:"Сохрани или немного снизь вес",text:`Последние подходы были тяжёлыми${last.rpe!=null?` (RPE ${last.rpe})`:""}. Не гонись за прибавкой: повтори вес с чистой техникой или снизь его на 2,5–5%, если не добираешь повторы.`,kind:"warning"};}
 if(allEasy||highReps&&avgRpe<=8){const step=last.weight>=40?2.5:1.25;return {title:"Можно осторожно прибавить",text:`Если все подходы были чистыми и без боли, попробуй на следующей тренировке примерно +${step} кг (или минимальный доступный шаг). Если техника ухудшится — верни прежний вес.`,kind:"good"};}
 return {title:"Оставь текущий вес",text:"Сначала закрепи повторения и технику. Повышай нагрузку постепенно, когда целевой диапазон даётся уверенно.",kind:"neutral"};
}
function renderWorkout(){
 $("#exerciseCount").textContent=data.current.length;
 $("#setCount").textContent=data.current.reduce((n,e)=>n+e.sets.length,0);
 $("#volumeCount").textContent=Math.round(data.current.reduce((n,e)=>n+e.sets.reduce((s,x)=>s+x.weight*x.reps,0),0)).toLocaleString("ru-RU");
 const root=$("#exerciseList");
 if(!data.current.length){root.innerHTML='<div class="empty">Пока нет упражнений.<br>Нажми «Добавить», чтобы начать тренировку.</div>';return;}
 root.innerHTML=data.current.map((e,i)=>{const rec=recommendation(e.sets);return `<article class="exercise-card"><div class="exercise-main"><div class="exercise-thumb">${e.icon}</div><div class="exercise-info"><b>${esc(e.name)}</b><small>${esc(e.group)} · ${e.sets.length} подходов</small></div><div class="exercise-actions"><button class="mini-btn" data-demo="${i}">Техника</button><button class="mini-btn" data-set="${i}">+ Подход</button></div></div>${e.sets.length?`<div class="set-list">${e.sets.map((s,j)=>`<div class="set-row"><span>${j+1} подход${s.rpe?` · RPE ${s.rpe}`:""}</span><span>${s.weight} кг × ${s.reps}</span></div>`).join("")}<div class="recommendation ${rec.kind}"><b>${rec.title}</b><small>${rec.text}</small></div></div>`:""}</article>`;}).join("");
 root.querySelectorAll("[data-set]").forEach(b=>b.addEventListener("click",()=>openSet(+b.dataset.set)));
 root.querySelectorAll("[data-demo]").forEach(b=>b.addEventListener("click",()=>showDemo(data.current[+b.dataset.demo])));
}
function showDemo(ex){$("#demoTitle").textContent=ex.name;$("#demoText").textContent=ex.technique;$("#exerciseDemo").querySelector(".demo-figure").textContent=ex.icon;$("#exerciseDialog").showModal();}
function openSet(i){activeExercise=i;const ex=data.current[i];$("#setDialogTitle").textContent=ex.name;const prev=ex.sets.at(-1);$("#setWeight").value=prev?.weight??"";$("#setReps").value=prev?.reps??"";$("#setRpe").value="";$("#setDialog").showModal();}
$("#saveSet").addEventListener("click",e=>{e.preventDefault();const weight=Number($("#setWeight").value),reps=Number($("#setReps").value);if(!Number.isFinite(weight)||weight<0||!Number.isInteger(reps)||reps<1)return;data.current[activeExercise].sets.push({weight,reps,rpe:$("#setRpe").value?Number($("#setRpe").value):null});save();$("#setDialog").close();renderWorkout();});
function fillExerciseOptions(filter="") {const sel=$("#exerciseSelect"), q=filter.toLowerCase();const groups={};catalog.forEach((x,i)=>{if((x[0]+" "+x[1]).toLowerCase().includes(q)){(groups[x[4]]||= []).push({x,i});}});sel.innerHTML=Object.entries(groups).map(([g,items])=>`<optgroup label="${g}">${items.map(({x,i})=>`<option value="${i}">${x[0]}</option>`).join("")}</optgroup>`).join("");if(sel.options.length)updateDemo(+sel.value);else{$("#demoTitle").textContent="Ничего не найдено";$("#demoText").textContent="Попробуй другое название.";}}
$("#addExercise").onclick=()=>{fillExerciseOptions();$("#exerciseSearch").value="";$("#exerciseDialog").showModal();};
$("#exerciseSearch").addEventListener("input",e=>fillExerciseOptions(e.target.value));
function updateDemo(i){const x=catalog[i];if(!x)return;$("#demoTitle").textContent=x[0];$("#demoText").textContent=x[2];$("#exerciseDemo .demo-figure").textContent=x[3];}
$("#exerciseSelect").addEventListener("change",()=>updateDemo(+$("#exerciseSelect").value));
$("#confirmExercise").addEventListener("click",e=>{e.preventDefault();const x=catalog[+$("#exerciseSelect").value];if(!x)return;if(!data.current.some(a=>a.name===x[0]))data.current.push({name:x[0],group:x[1],technique:x[2],icon:x[3],sets:[]});save();$("#exerciseDialog").close();renderWorkout();});
$("#finishWorkout").onclick=()=>{if(!data.current.length)return alert("Добавь хотя бы одно упражнение.");const sets=data.current.reduce((n,e)=>n+e.sets.length,0);if(!sets)return alert("Сначала запиши хотя бы один подход.");data.workouts.push({date:new Date().toISOString(),exercises:data.current});data.current=[];save();renderWorkout();renderAchievements();alert("Тренировка сохранена. Отличная работа!");};
function renderAchievements(){
 const flat=allSets(), workouts=data.workouts;
 const volume=flat.reduce((n,s)=>n+s.weight*s.reps,0);
 $("#workoutCount").textContent=workouts.length;$("#totalSets").textContent=flat.length;$("#bestLift").textContent=flat.length?Math.max(...flat.map(s=>s.weight))+" кг":"—";
 $("#totalVolume").textContent=Math.round(volume).toLocaleString("ru-RU")+" кг";
 $("#averageSets").textContent=workouts.length?(flat.length/workouts.length).toFixed(1).replace(".",","):"0";
 const dates=workouts.map(w=>new Date(w.date)).filter(d=>!isNaN(d));const first=dates.length?Math.min(...dates):null;const span=first?Math.max(1,Math.ceil((Date.now()-first)/604800000)):0;
 $("#weeklyFrequency").textContent=span?(workouts.length/span).toFixed(1).replace(".",","):"0";
 const perWorkout=workouts.slice(-8).map(w=>({date:new Date(w.date),volume:(w.exercises||[]).reduce((n,e)=>n+(e.sets||[]).reduce((a,s)=>a+s.weight*s.reps,0),0)}));
 const maxV=Math.max(1,...perWorkout.map(x=>x.volume));
 $("#volumeChart").innerHTML=perWorkout.length?perWorkout.map(x=>`<div class="bar-col"><b>${Math.round(x.volume)}</b><div class="bar-track"><i style="height:${Math.max(5,x.volume/maxV*100)}%"></i></div><small>${x.date.toLocaleDateString("ru-RU",{day:"numeric",month:"short"})}</small></div>`).join(""):'<p class="muted">График появится после первой сохранённой тренировки.</p>';
 const byName={};flat.forEach(s=>(byName[s.name]||=[]).push(s));
 const progress=Object.entries(byName).map(([name,sets])=>{sets.sort((a,b)=>new Date(a.date)-new Date(b.date));const best=Math.max(...sets.map(s=>s.weight));const last=sets.at(-1);const prev=sets.length>1?sets.at(-2):null;return {name,sets,best,last,change:prev?last.weight-prev.weight:null};}).sort((a,b)=>new Date(b.last.date)-new Date(a.last.date));
 $("#progressList").innerHTML=progress.length?progress.map(x=>`<div class="progress-item"><div><b>${esc(x.name)}</b><small>${new Date(x.last.date).toLocaleDateString("ru-RU")} · ${x.last.reps} повторений · лучший ${x.best} кг</small></div><strong>${x.last.weight} кг${x.change===null?"":` <small>${x.change>0?"+":""}${x.change} кг</small>`}</strong></div>`).join(""):'<p class="muted">Здесь появятся твои результаты после сохранения тренировок.</p>';
 const recs=progress.slice(0,8).map(x=>({name:x.name,...recommendation(x.sets)}));
 $("#recommendationList").innerHTML=recs.length?recs.map(r=>`<div class="recommendation ${r.kind}"><b>${esc(r.name)} — ${r.title}</b><small>${r.text}</small></div>`).join(""):'<p class="muted">Запиши несколько тренировок, и здесь появятся персональные подсказки.</p>';
}
function profile(){return {name:$("#profileName").value,bodyWeight:$("#bodyWeight").value,height:$("#height").value,goal:$("#goal").value};}
function loadProfile(){const p=data.profile||{};$("#profileName").value=p.name||"";$("#bodyWeight").value=p.bodyWeight||"";$("#height").value=p.height||"";$("#goal").value=p.goal||"Набор мышечной массы";}
$("#saveSettings").onclick=()=>{data.profile=profile();save();alert("Профиль сохранён.");};
$("#exportData").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="iron-track-backup.json";a.click();URL.revokeObjectURL(a.href);};
function addBubble(text,who){const el=document.createElement("div");el.className="bubble "+who;el.textContent=text;$("#chatMessages").append(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;}
function localCoachReply(message){
 const q=message.toLowerCase(), flat=allSets();
 if(/прогресс|анализ|статистик|объ[её]м/.test(q)){if(!flat.length)return "Пока мало данных для анализа. Сохрани несколько тренировок, и я сравню веса, повторы и объём.";const total=flat.reduce((a,s)=>a+s.weight*s.reps,0);const names=[...new Set(flat.map(s=>s.name))];return `Твоя история: ${data.workouts.length} тренировок, ${flat.length} подходов и ${Math.round(total).toLocaleString("ru-RU")} кг суммарного тоннажа.\n\n`+names.map(n=>{const a=flat.filter(s=>s.name===n),best=Math.max(...a.map(s=>s.weight)),last=a.at(-1);return `${n}: лучший вес ${best} кг; последний подход ${last.weight}×${last.reps}.`;}).join("\n")+"\n\nСравнивай одинаковые упражнения при похожей технике и самочувствии.";}
 if(/вес|увелич|прибав|тяжел|легче|остав/.test(q)){if(!flat.length)return "Пока нет истории подходов, поэтому не буду угадывать рабочий вес. Запиши вес, повторы и RPE.";const names=[...new Set(flat.map(s=>s.name))];return "Рекомендации по последним записям:\n"+names.map(n=>{const sets=flat.filter(s=>s.name===n);const r=recommendation(sets);const s=sets.at(-1);return `${n}: ${s.weight} кг × ${s.reps}. ${r.title}. ${r.text}`;}).join("\n\n");}
 if(/боль|болит|травм|головокруж|груд/.test(q))return "Не тренируйся через резкую или необычную боль. Прекрати упражнение; при боли в груди, обмороке, выраженной одышке или сильном головокружении нужна срочная медицинская помощь. Я не могу диагностировать травмы.";
 if(/техник|как делать/.test(q)){const found=catalog.find(x=>q.includes(x[0].toLowerCase()));return found?`${found[0]}: ${found[2]}`:"Напиши точное название упражнения — найду подсказку по технике в каталоге.";}
 return "Я встроенный тренер IRON TRACK. Могу оценить твои записи, подсказать ориентир по весу и разобрать технику. Для более точных рекомендаций указывай RPE и записывай все рабочие подходы.";
}
function askCoach(message){if(!message.trim())return;addBubble(message,"user");$("#coachInput").value="";$("#apiStatus").textContent="Локальный тренер анализирует твои записи.";const answer=localCoachReply(message);setTimeout(()=>{addBubble(answer,"ai");$("#apiStatus").textContent="Работает бесплатно, без API и регистрации.";},180);}
$("#coachForm").onsubmit=e=>{e.preventDefault();askCoach($("#coachInput").value);};
document.querySelectorAll("[data-prompt]").forEach(b=>b.onclick=()=>askCoach(b.dataset.prompt));
loadProfile();renderWorkout();renderAchievements();
if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
