let news=[
{title:"إطلاق لعبة جديدة",content:"تفاصيل لعبة جديدة مذهلة",category:"gaming"},
{title:"تقنية جديدة من آبل",content:"ابتكار جديد في الهواتف",category:"tech"}
];

let current='all';

function render(){
let container=document.getElementById('news');
let search=document.getElementById('search')?.value || '';

let filtered=news.filter(n=>{
return (current==='all'||n.category===current) &&
n.title.includes(search);
});

container.innerHTML=filtered.map(n=>
`<div class='card'>
<h3>${n.title}</h3>
<p>${n.content}</p>
</div>`
).join('');
}

function filter(c){
current=c;
render();
}

function toggleTheme(){
document.body.classList.toggle('light');
}

render();
