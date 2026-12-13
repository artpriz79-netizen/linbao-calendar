/* Personal practice calendar, independent of the continuous Ganzhi cycle.
   Winter month = regular Chinese lunar month 11, China civil dates.
   Modern editorial convention, not a reconstruction of historical calendars. */
(function(root){
'use strict';
const G=root.Ganzhi, D=G.DAY, steps=[100,200,300,400,600];
const langs=['ru','uk','en','de','es','fr'];
const words={
title:['Личный цикл практики','Особистий цикл практики','Personal practice cycle','Persönlicher Praxiszyklus','Ciclo personal de práctica','Cycle personnel de pratique'],
next:['Ближайший цзя-цзы (от выбранной даты)','Найближчий цзя-цзи (від обраної дати)','Next Jiazi (from selected date)','Nächster Jiazi (ab gewähltem Datum)','Próximo Jiazi (desde la fecha elegida)','Prochain Jiazi (depuis la date choisie)'],
winter:['Зимний цзя-цзы — 11-й лунный месяц','Зимовий цзя-цзи — 11-й місячний місяць','Winter Jiazi — lunar month 11','Winter-Jiazi — 11. Mondmonat','Jiazi de invierno — mes lunar 11','Jiazi hivernal — 11e mois lunaire'],
window:['Границы зимнего месяца','Межі зимового місяця','Winter month dates','Zeitraum des Wintermonats','Fechas del mes de invierno','Dates du mois hivernal'],
none:['В этом зимнем месяце нет дня цзя-цзы.','У цьому зимовому місяці немає дня цзя-цзи.','No Jiazi in this winter month.','Kein Jiazi in diesem Wintermonat.','No hay Jiazi en este mes de invierno.','Aucun Jiazi dans ce mois hivernal.'],
upcoming:['Следующий зимний цзя-цзы','Наступний зимовий цзя-цзи','Next winter Jiazi','Nächster Winter-Jiazi','Próximo Jiazi de invierno','Prochain Jiazi hivernal'],
use:['Назначить началом','Призначити початком','Set as start','Als Beginn setzen','Fijar como inicio','Définir comme début'],
clear:['Сбросить начало','Скинути початок','Clear start','Beginn löschen','Borrar inicio','Effacer le début'],
start:['Начало (день 1)','Початок (день 1)','Start (day 1)','Beginn (Tag 1)','Inicio (día 1)','Début (jour 1)'],
day:['День личного цикла','День особистого циклу','Personal cycle day','Persönlicher Zyklustag','Día del ciclo personal','Jour du cycle personnel'],
before:['До начала, дней','До початку, днів','Days until start','Tage bis Beginn','Días hasta el inicio','Jours avant le début'],
elapsed:['Прошло календарных дней','Минуло календарних днів','Calendar days elapsed','Verstrichene Kalendertage','Días naturales transcurridos','Jours calendaires écoulés'],
remaining:['Дней до рубежа 600','Днів до рубежу 600','Days to day 600','Tage bis Tag 600','Días hasta el día 600','Jours avant le jour 600'],
milestone:['Рубеж','Рубіж','Milestone','Meilenstein','Hito','Jalon'],
date:['Дата','Дата','Date','Datum','Fecha','Date'],
status:['Относительно выбранной даты','Відносно обраної дати','Relative to selected date','Zum gewählten Datum','Respecto a la fecha elegida','Par rapport à la date choisie'],
past:['Прошёл','Минув','Passed','Vergangen','Pasado','Passé'],
now:['В этот день','Цього дня','On this day','An diesem Tag','En este día','Ce jour'],
left:['Осталось дней: ','Залишилося днів: ','Days left: ','Verbleibende Tage: ','Días restantes: ','Jours restants : '],
noStart:['Выберите дату начала вручную в настройках или одной из кнопок выше.','Оберіть дату початку вручну в налаштуваннях або кнопкою вище.','Choose a start date manually in settings or use a button above.','Beginn in den Einstellungen oder mit einer Schaltfläche oben wählen.','Elige la fecha de inicio en ajustes o con un botón superior.','Choisissez le début dans les réglages ou via un bouton ci-dessus.'],
source:['Исторический текст: глава V «Линбао бифа» связывает выбор начала с зимним солнцестоянием, днём цзя-цзы и предварительной подготовкой.','Історичний текст: розділ V «Лінбао біфа» пов’язує початок із зимовим сонцестоянням, днем цзя-цзи та попередньою підготовкою.','Historical text: chapter V links the start to the winter solstice, Jiazi and prior preparation.','Historischer Text: Kapitel V verbindet den Beginn mit Wintersonnenwende, Jiazi und vorheriger Vorbereitung.','Texto histórico: el capítulo V vincula el inicio al solsticio de invierno, Jiazi y la preparación previa.','Texte historique : le chapitre V relie le début au solstice hivernal, à Jiazi et à la préparation préalable.'],
method:['Современная расчётная интерпретация: обычный 11-й месяц китайского календаря (даты Китая, UTC+8; високосный месяц исключён). Это не обязательное совпадение с самим днём солнцестояния. Показан зимний месяц выбранного года или предыдущего, если выбранная дата ещё в нём.','Сучасна розрахункова інтерпретація: звичайний 11-й місяць китайського календаря (дати Китаю, UTC+8; вставний місяць виключено). Це не обов’язковий збіг із днем сонцестояння. Показано зимовий місяць обраного року або попереднього, якщо дата ще в ньому.','Modern calculation: regular Chinese lunar month 11 (China civil dates, UTC+8; leap month excluded). It need not coincide with the solstice day. Shows the winter month of the selected year or the previous one if the selected date is still in it.','Moderne Berechnung: regulärer 11. chinesischer Mondmonat (chinesische Daten, UTC+8; Schaltmonat ausgeschlossen). Keine notwendige Übereinstimmung mit dem Sonnenwendetag. Angezeigt wird der Wintermonat des gewählten Jahres oder des Vorjahres, falls das Datum noch darin liegt.','Cálculo moderno: mes lunar chino 11 ordinario (fechas de China, UTC+8; excluye el mes intercalar). No tiene que coincidir con el día del solsticio. Se muestra el mes de invierno del año elegido o del anterior si la fecha aún pertenece a él.','Calcul moderne : 11e mois lunaire chinois ordinaire (dates chinoises, UTC+8 ; mois intercalaire exclu). Il ne coïncide pas nécessairement avec le jour du solstice. Le mois hivernal de l’année choisie ou du précédent est affiché si la date y appartient encore.'],
note:['Рубежи — календарные ориентиры, не подтверждение результатов практики. День начала считается днём 1. Дата сохраняется только в этом браузере. Лунный расчёт зависит от реализации Intl в браузере; исторические даты требуют сверки.','Рубежі — календарні орієнтири, не підтвердження результатів практики. День початку — день 1. Дата зберігається лише в цьому браузері. Місячний розрахунок залежить від Intl; історичні дати потребують перевірки.','Milestones are calendar markers, not evidence of practice results. Start counts as day 1. The date is saved only in this browser. Lunar calculations depend on browser Intl; historical dates require verification.','Meilensteine sind Kalendermarken, kein Nachweis von Praxisresultaten. Der Beginn zählt als Tag 1. Das Datum bleibt nur in diesem Browser gespeichert. Mondberechnungen hängen von Intl ab; historische Daten prüfen.','Los hitos son referencias del calendario, no pruebas de resultados. El inicio cuenta como día 1. La fecha solo se guarda en este navegador. El cálculo lunar depende de Intl; verifica las fechas históricas.','Les jalons sont calendaires, pas des preuves de résultats. Le début compte comme jour 1. La date reste dans ce navigateur. Le calcul lunaire dépend d’Intl ; vérifier les dates historiques.'],
unavailable:['Лунный расчёт недоступен в этом браузере или за пределами 1900–2100.','Місячний розрахунок недоступний у цьому браузері або поза 1900–2100.','Lunar calculation unavailable in this browser or outside 1900–2100.','Mondberechnung in diesem Browser oder außerhalb 1900–2100 nicht verfügbar.','Cálculo lunar no disponible en este navegador o fuera de 1900–2100.','Calcul lunaire indisponible dans ce navigateur ou hors 1900–2100.'],
noFuture:['Нет найденной даты в пределах 1900–2100.','Немає знайденої дати в межах 1900–2100.','No date found within 1900–2100.','Kein Datum innerhalb 1900–2100 gefunden.','No se encontró fecha entre 1900 y 2100.','Aucune date trouvée entre 1900 et 2100.']
};
let lunar;
try{lunar=new Intl.DateTimeFormat('en-u-ca-chinese',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric'});if(lunar.resolvedOptions().calendar!=='chinese')lunar=null}catch{}
const cache=new Map(), min=G.date(1900,1,1), max=G.date(2100,12,31);
function month11(d){return lunar.formatToParts(new Date(d+12*3600000)).find(p=>p.type==='month')?.value==='11'}
function winter(y){if(!lunar||y<1899||y>2100)return null;if(cache.has(y))return cache.get(y);let days=[];for(let d=G.date(y,11,15);d<=G.date(y+1,2,1);d+=D)if(month11(d))days.push(d);let result=days.length>=29&&days.length<=30&&days[days.length-1]-days[0]===(days.length-1)*D?{first:days[0],last:days[days.length-1],jia:days.find(d=>G.index(d)===0)??null}:null;cache.set(y,result);return result}
function nextJia(d){return d+G.mod(-G.index(d),60)*D}
function nextWinter(d){let y=new Date(d).getUTCFullYear();for(let i=y-1;i<=2100;i++){let w=winter(i);if(!w)return null;if(w.jia!==null&&w.jia>=d&&w.jia<=max)return w.jia}return null}
function progress(d,start){let elapsed=Math.round((d-start)/D);return {elapsed,day:elapsed+1,remaining:Math.max(0,599-elapsed),milestones:steps.map(n=>({n,date:start+(n-1)*D,delta:n-1-elapsed}))}}
root.LinbaoPersonal={winter,nextJia,nextWinter,progress};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id), key='linbao-practice-start-v1';
function save(){try{const v=$('start').value;if(v)localStorage.setItem(key,v);else localStorage.removeItem(key)}catch{}}
function button(label,date){const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=!(date>=min&&date<=max);b.onclick=()=>{$('start').value=G.iso(date);save();root.linbaoRender()};return b}
function draw(){const box=$('cycle'), d=G.parse($('date').value),start=G.parse($('start').value),li=Math.max(0,langs.indexOf($('lang').value)),t=k=>words[k][li];if(!box||!Number.isFinite(d))return;box.replaceChildren();
const el=(tag,txt,parent=box,cls='')=>{let e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e};
const line=(label,date,action=true)=>{let p=el('p',label+': ');el('b',G.iso(date),p);if(action){p.append(document.createTextNode(' '));p.append(button(t('use'),date))}};
el('p',t('source'),box,'foot');el('p',t('method'),box,'foot');
line(t('next'),nextJia(d));
let y=new Date(d).getUTCFullYear(),prev=winter(y-1),w=prev&&d>=prev.first&&d<=prev.last?prev:winter(y);
if(w){el('p',t('window')+': '+G.iso(w.first)+' — '+G.iso(w.last));if(w.jia!==null)line(t('winter'),w.jia);else el('p',t('none'));let n=nextWinter(d);if(n!==null)line(t('upcoming'),n);else el('p',t('noFuture'))}else el('p',t('unavailable'),box,'warn');
el('h3',t('title'));
if(Number.isFinite(start)&&start>=min&&start<=max){const p=progress(d,start);line(t('start'),start,false);let clear=el('button',t('clear'));clear.type='button';clear.onclick=()=>{$('start').value='';save();root.linbaoRender()};
el('p',p.day<1?t('before')+': '+(-p.elapsed):t('day')+': '+p.day+' · '+t('elapsed')+': '+p.elapsed+' · '+t('remaining')+': '+p.remaining);
const bar=el('progress','');bar.max=600;bar.value=Math.max(0,Math.min(600,p.day));bar.style.width='100%';bar.setAttribute('aria-label',t('day'));
const table=el('table',''),head=el('thead','',table),hr=el('tr','',head);for(const k of ['milestone','date','status'])el('th',t(k),hr);const body=el('tbody','',table);for(const row of p.milestones){let tr=el('tr','',body);el('td',String(row.n),tr);el('td',G.iso(row.date),tr);el('td',row.delta<0?t('past'):row.delta===0?t('now'):t('left')+row.delta,tr)}
}else el('p',t('noStart'));
el('p',t('note'),box,'foot');
}
try{const saved=localStorage.getItem(key),d=G.parse(saved);if(d>=min&&d<=max)$('start').value=saved}catch{}
$('start').addEventListener('change',save);
root.addEventListener('linbao:state',draw);
root.linbaoRender();
})(globalThis);
