window.CATCOUNTS={"tawagoto": 1679, "haru": 567, "himari": 400, "soccer": 202, "hinako": 184, "food": 175, "stone": 109, "suncatcher": 72, "travel": 68, "other": 41, "bujo": 33, "invest": 11};
window.CALHTML="<div class=\"cal-nav\"><a href=\"%REL%archive/2026-11/index.html\">«</a><a class=\"cal-m\" href=\"%REL%archive/2026-12/index.html\">2026年12月</a></div>\n<table class=\"cal\"><tr><th class=\"sun\">日</th><th>月</th><th>火</th><th>水</th><th>木</th><th>金</th><th class=\"sat\">土</th></tr><tr><td></td><td></td><td><a href=\"%REL%posts/3527.html\">1</a></td><td><a href=\"%REL%posts/3528.html\">2</a></td><td>3</td><td><a href=\"%REL%posts/3529.html\">4</a></td><td>5</td></tr><tr><td>6</td><td>7</td><td><a href=\"%REL%posts/3530.html\">8</a></td><td><a href=\"%REL%posts/3531.html\">9</a></td><td><a href=\"%REL%posts/3532.html\">10</a></td><td><a href=\"%REL%posts/3533.html\">11</a></td><td>12</td></tr><tr><td>13</td><td>14</td><td><a href=\"%REL%posts/3534.html\">15</a></td><td><a href=\"%REL%posts/3535.html\">16</a></td><td><a href=\"%REL%posts/3536.html\">17</a></td><td><a href=\"%REL%posts/3537.html\">18</a></td><td>19</td></tr><tr><td>20</td><td><a href=\"%REL%posts/3538.html\">21</a></td><td>22</td><td><a href=\"%REL%posts/3539.html\">23</a></td><td>24</td><td><a href=\"%REL%posts/3540.html\">25</a></td><td><a href=\"%REL%posts/3541.html\">26</a></td></tr><tr><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td><td></td><td></td></tr></table>";
(function(){
var c=window.CATCOUNTS||{};
var els=document.querySelectorAll('span.n[data-cat]');
for(var i=0;i<els.length;i++){var v=c[els[i].getAttribute('data-cat')];if(v!==undefined)els[i].textContent=v;}
var slots=document.querySelectorAll('.cal-slot');
for(var j=0;j<slots.length;j++){
slots[j].innerHTML=window.CALHTML.split('%REL%').join(slots[j].getAttribute('data-rel')||'');}
})();
