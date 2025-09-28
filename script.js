/* ========== Script für Karten-App "Bei der Arbeit" ========== */

/* 1) Wörter: DE → RU */
const DATA_WORDS = [
  {front:"die Abrechnung", back:"расчёт, отчёт"},
  {front:"der Anhang", back:"вложение, приложение (к письму)"},
  {front:"das Anschreiben", back:"сопроводительное письмо"},
  {front:"der Buchhalter / die Buchhalterin", back:"бухгалтер"},
  {front:"der Posten", back:"должность, пост"},
  {front:"die Stellenanzeige", back:"объявление о вакансии"},
  {front:"absolvieren + A", back:"заканчивать, оканчивать (обучение, вуз)"},
  {front:"ausschreiben + A", back:"объявлять, публиковать (вакансию)"},
  {front:"bereithalten + A", back:"держать наготове, иметь в запасе"},
  {front:"bewältigen + A", back:"справляться (с ситуацией/проблемой)"},
  {front:"durchbringen + A", back:"содержать (семью), прокормить"},
  {front:"durchgehen + A", back:"пройти/разобрать (уч. материал, доклад)"},
  {front:"durchhalten + A", back:"выдержать, продержаться (время, учёбу)"},
  {front:"durchlaufen + A", back:"пройти (обучение, карьерный этап)"},
  {front:"durchstehen + A", back:"пережить, выдержать (тяжёлое время)"},
  {front:"durchziehen + A", back:"довести до конца (план, работу)"},
  {front:"hinbekommen + A", back:"справиться, «сделать как надо»"},
  {front:"investieren + A", back:"инвестировать (время, деньги, усилия)"},
  {front:"meistern + A", back:"мастерски справиться; овладеть"},
  {front:"scheitern (an + D)", back:"потерпеть неудачу (из-за чего-л.)"},
  {front:"stoßen auf + A", back:"наткнуться на (объявление, идею)"},
  {front:"übernehmen + A", back:"брать на себя (ответственность, задачи)"},
  {front:"umfassen + A", back:"охватывать, включать"},
  {front:"versagen", back:"дать сбой; провалиться"},
  {front:"sich (D) vorstellen können", back:"мочь представить себе"},
  {front:"sich weiterbilden", back:"повышать квалификацию"},
  {front:"zustande bringen + A", back:"осуществить, реализовать"},
  {front:"sich (D) zutrauen", back:"осмелиться, считать себя способным"},
  {front:"anspruchsvoll", back:"требовательный, сложный"},
  {front:"EDV-gestützt", back:"компьютеризированный, при поддержке ЭВМ"},
  {front:"kaufmännisch", back:"коммерческий, торговый"},
  {front:"mittelständisch", back:"относящийся к среднему бизнесу"},
  {front:"tätig", back:"работающий, занятый, действующий"},
  {front:"(Berufs-)Erfahrung(en) sammeln", back:"набирать (профессиональный) опыт"},
  {front:"sich (D) bewusst sein (+ G)", back:"осознавать (свою ответственность и т.п.)"},
  {front:"auf die Beine stellen + A", back:"поставить на ноги (проект, команду)"},
  {front:"zur allgemeinen Zufriedenheit", back:"к всеобщему удовлетворению"},
  {front:"Misserfolge erleiden", back:"терпеть неудачи"},
  {front:"Schiffbruch erleiden", back:"потерпеть крах"},
  {front:"etwas an die Wand fahren", back:"загубить (компанию)"},
  {front:"auf die Nase fallen", back:"потерпеть фиаско"}
];

/* 2) Lücken */
const DATA_GAP = [
  {front:"Bitte senden Sie die ___ bis Freitag. (Отправьте, пожалуйста, расчёт к пятнице.)", back:"Bitte senden Sie die Abrechnung bis Freitag."},
  {front:"In der E-Mail finden Sie den ___ . (В письме вы найдёте вложение.)", back:"In der E-Mail finden Sie den Anhang."},
  {front:"Das ___ sollte individuell und fehlerfrei sein. (Сопроводительное письмо должно быть без ошибок.)", back:"Das Anschreiben sollte individuell und fehlerfrei sein."},
  {front:"Die Firma sucht einen erfahrenen ___ . (Фирма ищет опытного бухгалтера.)", back:"Die Firma sucht einen erfahrenen Buchhalter."},
  {front:"Für diesen ___ gibt es viele Bewerber. (На эту должность много кандидатов.)", back:"Für diesen Posten gibt es viele Bewerber."},
  {front:"Er hat die ___ gestern in der Zeitung gesehen. (Он увидел объявление о вакансии в газете.)", back:"Er hat die Stellenanzeige gestern in der Zeitung gesehen."},
  {front:"Sie hat ihr Studium erfolgreich ___ . (Она успешно закончила учёбу.)", back:"Sie hat ihr Studium erfolgreich absolviert."},
  {front:"Die Stadt hat drei neue Stellen ___ . (Город объявил три новые вакансии.)", back:"Die Stadt hat drei neue Stellen ausgeschrieben."},
  {front:"Wir müssen genügend Ressourcen ___ . (Мы должны держать ресурсы наготове.)", back:"Wir müssen genügend Ressourcen bereithalten."},
  {front:"Gemeinsam konnte das Team die Krise ___ . (Команда справилась с кризисом.)", back:"Gemeinsam konnte das Team die Krise bewältigen."},
  {front:"Er musste seine Familie allein ___ . (Ему пришлось содержать семью одному.)", back:"Er musste seine Familie allein durchbringen."},
  {front:"Lass uns den Lernstoff noch einmal ___ . (Давай ещё раз пройдём учебный материал.)", back:"Lass uns den Lernstoff noch einmal durchgehen."},
  {front:"Trotz Müdigkeit hat sie das Praktikum ___ . (Несмотря на усталость, она выдержала практику.)", back:"Trotz Müdigkeit hat sie das Praktikum durchgehalten."},
  {front:"Er hat eine duale Ausbildung ___ . (Он прошёл дуальное обучение.)", back:"Er hat eine duale Ausbildung durchlaufen."},
  {front:"Wir haben die schwere Zeit zusammen ___ . (Мы пережили тяжёлые времена вместе.)", back:"Wir haben die schwere Zeit zusammen durchgestanden."},
  {front:"Sie hat den Plan konsequent ___ . (Она довела план до конца.)", back:"Sie hat den Plan konsequent durchgezogen."},
  {front:"Wir bekommen das Projekt schon ___ . (Мы справимся с проектом.)", back:"Wir bekommen das Projekt schon hin."},
  {front:"Das Unternehmen will mehr Zeit und Geld ___ . (Компания хочет инвестировать больше времени и денег.)", back:"Das Unternehmen will mehr Zeit und Geld investieren."},
  {front:"Die schwierige Lage hat er souverän ___ . (Он мастерски справился с трудной ситуацией.)", back:"Die schwierige Lage hat er souverän gemeistert."},
  {front:"Das Vorhaben ist an fehlenden Daten ___ . (Проект провалился из-за отсутствия данных.)", back:"Das Vorhaben ist an fehlenden Daten gescheitert."},
  {front:"Bei der Recherche ___ ich auf eine interessante Anzeige. (Во время поиска я наткнулся на интересное объявление.)", back:"Bei der Recherche stieß ich auf eine interessante Anzeige."},
  {front:"Er hat die Leitung des Teams ___ . (Он взял на себя руководство командой.)", back:"Er hat die Leitung des Teams übernommen."},
  {front:"Der Aufgabenbereich ___ auch die Budgetplanung. (Обязанности включают планирование бюджета.)", back:"Der Aufgabenbereich umfasst auch die Budgetplanung."},
  {front:"Beim Test hat die neue Software völlig ___ . (На тесте новая программа полностью отказала.)", back:"Beim Test hat die neue Software völlig versagt."},
  {front:"Ich kann mir gut ___ , im Ausland zu arbeiten. (Я могу представить себе работу за границей.)", back:"Ich kann mir gut vorstellen, im Ausland zu arbeiten."},
  {front:"Nach dem Kurs möchte sie sich beruflich ___ . (После курса она хочет повысить квалификацию.)", back:"Nach dem Kurs möchte sie sich beruflich weiterbilden."},
  {front:"Gemeinsam haben wir das Projekt ___ . (Мы реализовали проект вместе.)", back:"Gemeinsam haben wir das Projekt zustande gebracht."},
  {front:"___ du dir zu, die Präsentation allein zu halten? (Ты осмелишься провести презентацию один?)", back:"Traust du dir zu, die Präsentation allein zu halten?"},
  {front:"Die Aufgabe ist sehr ___ und erfordert Erfahrung. (Это задание очень требовательное и требует опыта.)", back:"Die Aufgabe ist sehr anspruchsvoll und erfordert Erfahrung."},
  {front:"Die Auswertung ist vollständig ___ . (Анализ полностью компьютеризирован.)", back:"Die Auswertung ist vollständig EDV-gestützt."},
  {front:"Er hat eine ___ Ausbildung. (У него коммерческое образование.)", back:"Er hat eine kaufmännische Ausbildung."},
  {front:"Unser Unternehmen ist ___ geprägt. (Наша компания относится к среднему бизнесу.)", back:"Unser Unternehmen ist mittelständisch geprägt."},
  {front:"Sie ist seit 2018 in diesem Bereich ___ . (Она работает в этой сфере с 2018 года.)", back:"Sie ist seit 2018 in diesem Bereich tätig."},
  {front:"Studierende sollten früh ___ sammeln. (Студенты должны рано набирать опыт.)", back:"Studierende sollten früh Berufserfahrung sammeln."},
  {front:"Die Führungskräfte sind sich ihrer Verantwortung ___ . (Руководители осознают свою ответственность.)", back:"Die Führungskräfte sind sich ihrer Verantwortung bewusst."},
  {front:"Wir haben das neue Team in zwei Wochen ___ . (Мы поставили новую команду на ноги за две недели.)", back:"Wir haben das neue Team in zwei Wochen auf die Beine gestellt."},
  {front:"Das Projekt wurde ___ abgeschlossen. (Проект завершили к общему удовлетворению.)", back:"Das Projekt wurde zur allgemeinen Zufriedenheit abgeschlossen."},
  {front:"Er hat mehrere ___ ___ . (Он потерпел несколько неудач.)", back:"Er hat mehrere Misserfolge erlitten."},
  {front:"Das Vorhaben hat ___ ___ . (Предприятие потерпело полный крах.)", back:"Das Vorhaben hat Schiffbruch erlitten."},
  {front:"Durch Fehlentscheidungen hat er die Firma ___ . (Из-за ошибок он загубил фирму.)", back:"Durch Fehlentscheidungen hat er die Firma an die Wand gefahren."},
  {front:"Mit dieser riskanten Idee ist sie ___ . (С этой рискованной идеей она потерпела фиаско.)", back:"Mit dieser riskanten Idee ist sie auf die Nase gefallen."},
];

/* 3) Übersetzung */
const DATA_TRANSLATE = [
  {front:"Отправьте, пожалуйста, расчёт к пятнице.", back:"Bitte senden Sie die Abrechnung bis Freitag."},
  {front:"В письме вы найдёте вложение.", back:"In der E-Mail finden Sie den Anhang."},
  {front:"Сопроводительное письмо должно быть коротким.", back:"Das Anschreiben soll kurz sein."},
  {front:"Нам нужен опытный бухгалтер.", back:"Wir brauchen einen erfahrenen Buchhalter."},
  {front:"На эту должность много кандидатов.", back:"Für diesen Posten gibt es viele Bewerber."},
  {front:"Он увидел объявление о вакансии в газете.", back:"Er hat die Stellenanzeige in der Zeitung gesehen."},
  {front:"Она закончила учёбу с успехом.", back:"Sie hat ihr Studium mit Erfolg absolviert."},
  {front:"Город объявил три новые вакансии.", back:"Die Stadt hat drei neue Stellen ausgeschrieben."},
  {front:"Мы должны держать ресурсы наготове.", back:"Wir müssen Ressourcen bereithalten."},
  {front:"Команда справилась с кризисом.", back:"Das Team hat die Krise bewältigt."},
  {front:"Он один содержал семью.", back:"Er hat die Familie allein durchgebracht."},
  {front:"Давайте ещё раз пройдём учебный материал.", back:"Gehen wir den Lernstoff noch einmal durch."},
  {front:"Она выдержала трудный семестр.", back:"Sie hat das schwierige Semester durchgehalten."},
  {front:"Он прошёл двухгодичное обучение.", back:"Er hat eine zweijährige Ausbildung durchlaufen."},
  {front:"Мы пережили тяжёлые времена.", back:"Wir haben die schwere Zeit durchgestanden."},
  {front:"Она довела план до конца.", back:"Sie hat den Plan konsequent durchgezogen."},
  {front:"Мы как-нибудь справимся с проектом.", back:"Wir bekommen das Projekt schon hin."},
  {front:"Компания инвестирует время и деньги.", back:"Das Unternehmen investiert Zeit und Geld."},
  {front:"Он мастерски справился с ситуацией.", back:"Er hat die Situation gemeistert."},
  {front:"Проект провалился из-за ошибок.", back:"Das Projekt ist an Fehlern gescheitert."},
  {front:"Я наткнулся на интересную идею.", back:"Ich bin auf eine interessante Idee gestoßen."},
  {front:"Он взял на себя руководство.", back:"Er hat die Leitung übernommen."},
  {front:"Обязанности включают бюджетирование.", back:"Der Aufgabenbereich umfasst die Budgetplanung."},
  {front:"Новая система полностью отказала.", back:"Das neue System hat völlig versagt."},
  {front:"Я могу представить себе работать за границей.", back:"Ich kann mir vorstellen, im Ausland zu arbeiten."},
  {front:"Она хочет повышать квалификацию.", back:"Sie möchte sich weiterbilden."},
  {front:"Мы реализовали проект.", back:"Wir haben das Projekt zustande gebracht."},
  {front:"Ты осмелишься провести презентацию один?", back:"Traust du dir zu, die Präsentation allein zu halten?"},
  {front:"Это задание очень требовательное.", back:"Die Aufgabe ist sehr anspruchsvoll."},
  {front:"Анализ полностью компьютеризирован.", back:"Die Auswertung ist EDV-gestützt."},
  {front:"У него коммерческое образование.", back:"Er hat eine kaufmännische Ausbildung."},
  {front:"Наша фирма относится к среднему бизнесу.", back:"Unsere Firma ist mittelständisch."},
  {front:"Она работает в этом секторе с 2018 года.", back:"Sie ist seit 2018 in diesem Bereich tätig."},
  {front:"Молодые специалисты должны набирать опыт.", back:"Junge Fachkräfte sollten Berufserfahrung sammeln."},
  {front:"Руководители осознают свою ответственность.", back:"Die Führungskräfte sind sich ihrer Verantwortung bewusst."},
  {front:"Мы поставили команду на ноги за две недели.", back:"Wir haben das Team in zwei Wochen auf die Beine gestellt."},
  {front:"Проект завершили к общему удовлетворению.", back:"Das Projekt wurde zur allgemeinen Zufriedenheit abgeschlossen."},
  {front:"Он пережил несколько неудач.", back:"Er hat mehrere Misserfolge erlitten."},
  {front:"Проект потерпел полный крах.", back:"Das Vorhaben hat Schiffbruch erlitten."},
  {front:"Он загубил компанию неправильными решениями.", back:"Er hat das Unternehmen an die Wand gefahren."},
  {front:"С этой идеей она потерпела фиаско.", back:"Mit dieser Idee ist sie auf die Nase gefallen."}
];

/* === Логика === */
let DATA = [];
let current = 0;

const menu = document.getElementById('menu');
const exercise = document.getElementById('exercise');
const title = document.getElementById('title');
const card = document.getElementById('card');
const front = document.getElementById('front');
const back = document.getElementById('back');
const counter = document.getElementById('counter');
const closeBtn = document.getElementById('closeApp');
const backToMenu = document.getElementById('backToMenu');

function shuffle(array){
  for(let i=array.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [array[i],array[j]]=[array[j],array[i]];
  }
  return array;
}
function setCardHeight(){
  const h=Math.max(front.scrollHeight, back.scrollHeight, 180);
  document.getElementById('inner').style.minHeight = h+'px';
}
function render(){
  const item=DATA[current];
  front.innerHTML=item.front;
  back.innerHTML=item.back;
  card.classList.remove('show');
  counter.textContent=`Karte ${current+1} von ${DATA.length}`;
  requestAnimationFrame(setCardHeight);
}
function showMenu(){
  exercise.classList.add('hidden');
  menu.classList.remove('hidden');
  title.textContent='Hauptmenü';
}
function startExercise(type){
  if(type==='words'){ DATA=[...DATA_WORDS]; title.textContent='Karten – Wörter'; }
  else if(type==='gap'){ DATA=[...DATA_GAP]; title.textContent='Karten – Lücken'; }
  else if(type==='translate'){ DATA=[...DATA_TRANSLATE]; title.textContent='Karten – Übersetzung'; }
  DATA = shuffle(DATA);
  current = 0;
  menu.classList.add('hidden');
  exercise.classList.remove('hidden');
  render();
}

document.getElementById('nextBtn').addEventListener('click',()=>{ current=(current+1)%DATA.length; render(); });
document.getElementById('prevBtn').addEventListener('click',()=>{ current=(current-1+DATA.length)%DATA.length; render(); });
document.getElementById('shuffleBtn').addEventListener('click',()=>{ DATA=shuffle(DATA); current=0; render(); });
card.addEventListener('click',()=>{ card.classList.toggle('show'); requestAnimationFrame(setCardHeight); });
window.addEventListener('resize',setCardHeight);

backToMenu.addEventListener('click',(e)=>{ e.preventDefault(); showMenu(); });
closeBtn.addEventListener('click',(e)=>{
  e.preventDefault();
  try { window.close(); } catch(e){}
  setTimeout(()=>{ alert('Sie können die App über den Zurück-Button Ihres Geräts schließen.'); },200);
});

showMenu();
