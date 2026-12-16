var CATS={fic:["Художественная литература","#8c3b3b"],sci:["Научная литература","#2f6f73"],tex:["Учебники","#5a5a8c"],his:["Историческая литература","#8a6a2a"],fan:["Фантастика","#3d5a9c"],kid:["Детская литература","#4a8a4a"]};
var B=[
["Мастер и Маргарита","Михаил Булгаков","fic","роман","Москва 1930-х, дьявол с свитой и история любви писателя."],
["Преступление и наказание","Фёдор Достоевский","fic","роман","Студент совершает убийство и мучается его последствиями."],
["Евгений Онегин","Александр Пушкин","fic","роман в стихах","История столичного денди, любви и несостоявшегося счастья."],
["Краткая история времени","Стивен Хокинг","sci","космология","О Вселенной, чёрных дырах и времени простым языком."],
["Космос","Карл Саган","sci","астрономия","Путешествие по истории науки и Вселенной."],
["Алгебра, 9 класс","Ю. Макарычев и др.","tex","математика","Школьный учебник: функции, уравнения, прогрессии."],
["Физика, 10 класс","Г. Мякишев и др.","tex","физика","Механика, молекулярная физика, основы термодинамики."],
["История государства Российского","Николай Карамзин","his","история","Многотомный труд о истории России от древности."],
["Курс русской истории","Василий Ключевский","his","история","Лекции о развитии российского государства и общества."],
["Солярис","Станислав Лем","fan","научная фантастика","Планета-океан и контакт, который меняет людей."],
["Понедельник начинается в субботу","А. и Б. Стругацкие","fan","юмористическая фантастика","Научный институт магии и учёные-волшебники."],
["Основание","Айзек Азимов","fan","научная фантастика","Как сохранить знания, когда рушится галактическая империя."],
["Маленький принц","Антуан де Сент-Экзюпери","kid","сказка","Притча о дружбе и о том, что главное скрыто от глаз."],
["Приключения Тома Сойера","Марк Твен","kid","приключения","Весёлые проделки мальчишки на берегу Миссисипи."],
["Малыш и Карлсон","Астрид Линдгрен","kid","сказка","Мальчик дружит с забавным человечком с пропеллером."]
];
var POP=[0,12,3,10,1];
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return s.toLowerCase().replace(/ё/g,"е")}
function stem(w){return w.length>5?w.slice(0,w.length-2):w}
/* shelf */
(function(){var h=[84,104,70,96,112,78,100,90,66,108,88,98,74,102,94,80,110,86,100,72,92,106,82,96,76,104,90,98],c=Object.keys(CATS),s="";
for(var i=0;i<h.length;i++)s+='<i style="height:'+h[i]+'px;background:'+CATS[c[i%c.length]][1]+'"></i>';$("shelf").innerHTML=s})();
/* catalog */
var cat="all",term="";
function card(i,b){return '<button class="card" style="--c:'+CATS[b[2]][1]+'" data-i="'+i+'"><h3>'+esc(b[0])+'</h3><p class="a">'+esc(b[1])+'</p><p>'+esc(b[3])+'</p></button>'}
function render(){
var t=norm(term).split(/\s+/).filter(Boolean).map(stem),out="";
B.forEach(function(b,i){
if(cat!=="all"&&b[2]!==cat)return;
var hay=norm(b[0]+" "+b[1]+" "+b[3]+" "+CATS[b[2]][0]);
if(t.every(function(w){return hay.indexOf(w)>-1}))out+=card(i,b)});
$("grid").innerHTML=out||'<p class="empty">Ничего не найдено. Попробуйте другое название, автора или жанр.</p>'}
function tabs(){var h='<button class="tab" aria-pressed="'+(cat==="all")+'" data-c="all">Все</button>';
Object.keys(CATS).forEach(function(k){h+='<button class="tab" aria-pressed="'+(cat===k)+'" data-c="'+k+'">'+CATS[k][0]+'</button>'});$("tabs").innerHTML=h}
$("tabs").onclick=function(e){var c=e.target.getAttribute("data-c");if(c){cat=c;tabs();render()}};
$("s").oninput=function(e){term=e.target.value;render()};
$("grid").onclick=function(e){var c=e.target.closest(".card");if(c)say("Расскажи о книге «"+B[c.getAttribute("data-i")][0]+"»")};
$("pl").innerHTML=POP.map(function(i){return "<li>«"+esc(B[i][0])+"», "+esc(B[i][1])+"</li>"}).join("");
tabs();render();
/* chat */
var log=$("log"),busy=false;
function add(html,me){var d=document.createElement("div");d.className="m"+(me?" me":"");d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function books(list){return list.map(function(b){return '<span class="bk"><b>«'+esc(b[0])+'»</b>, '+esc(b[1])+'<br><em>'+esc(CATS[b[2]][0])+', '+esc(b[3])+'</em><br>'+esc(b[4])+'</span>'}).join("")}
function find(q){var t=norm(q).replace(/[^а-яa-z0-9 ]/g," ").split(/\s+/).filter(function(w){return w.length>3&&!/найди|книг|автор|почитать|расскажи|покажи|книга|книги|книгу|про|есть|нужна|нужно|хочу/.test(w)}).map(stem);
if(!t.length)return[];
return B.filter(function(b){var h=norm(b[0]+" "+b[1]+" "+b[3]+" "+CATS[b[2]][0]);return t.some(function(w){return h.indexOf(w)>-1})})}
function reply(q){
var n=norm(q),f;
if(/^(привет|здравств|добрый)/.test(n))return"Здравствуйте! Назовите книгу, автора или жанр — или напишите, что вам интересно, и я подберу чтение.";
if(/час|график|работает|запис|абонемент|штраф|продл|срок/.test(n))return"Правила и часы работы в этом прототипе не заданы. Подскажет библиотекарь на выдаче. Сюда их можно добавить отдельным блоком.";
if(/посове|порекоменд|рекоменд|что почитать|почитать/.test(n)){
var k=Object.keys(CATS).filter(function(c){return n.indexOf(norm(CATS[c][0]).slice(0,6))>-1||(c==="fan"&&/фантаст/.test(n))||(c==="kid"&&/дет|ребён|ребен|школьн/.test(n))||(c==="his"&&/истор/.test(n))||(c==="sci"&&/наук|космос/.test(n))||(c==="tex"&&/учебн|учёб|учеб/.test(n))})[0];
var p=B.filter(function(b){return!k||b[2]===k});
var s=p.sort(function(){return Math.random()-.5}).slice(0,2);
return"Вот что я могу посоветовать"+(k?" в разделе «"+CATS[k][0]+"»":"")+":"+books(s)}
f=find(q);
if(f.length)return"Нашёл в каталоге:"+books(f.slice(0,3));
if(/что такое|объясни|значит|термин|смысл|сюжет|о чем|о чём/.test(n))return"В демонстрационном режиме у меня нет подробных объяснений вне каталога. Я могу назвать автора, жанр и краткое содержание книг из каталога. Полные ответы даст ИИ, когда вы подключите его к серверу.";
return"Такой книги или темы в каталоге нет, и я не буду придумывать сведения. Попробуйте другое название, автора или жанр, например «фантастика» или «Лем».";
}
function serverAsk(q){/* Подключение ИИ: замените на fetch("/api/chat",...) к своему серверу, где хранится ключ */return Promise.reject(new Error("demo"))}
function say(q){
q=q.trim();if(!q||busy)return;busy=true;add(esc(q),true);
var w=add('<span class="dots" aria-label="Консультант печатает"><span></span><span></span><span></span></span>');
serverAsk(q).catch(function(){return new Promise(function(r){setTimeout(function(){r(reply(q))},650)})})
.then(function(a){w.innerHTML=a},function(){w.textContent="Не удалось получить ответ. Проверьте подключение к интернету и попробуйте ещё раз."})
.then(function(){busy=false;log.scrollTop=log.scrollHeight})}
$("f").onsubmit=function(e){e.preventDefault();var v=$("q").value;$("q").value="";say(v)};
document.querySelector(".acts").onclick=function(e){var a=e.target.getAttribute("data-a");
if(a==="find"){$("q").value="Найди книгу: ";$("q").focus()}
if(a==="rec")say("Посоветуй книгу");
if(a==="ask"){$("q").placeholder="Введите вопрос и нажмите «Отправить»";$("q").focus()}};
$("clear").onclick=function(){log.innerHTML="";greet()};
function greet(){add("Здравствуйте! Добро пожаловать в виртуальную библиотеку. Чем я могу вам помочь?")}
greet();
