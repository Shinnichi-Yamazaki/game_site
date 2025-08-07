const game_list=[//ゲーム一覧
  {name:'DragonBuster',price:1423,about:"町を脅かすドラゴン、その退治に任命された主人公たちの冒険",},
  {name:'SwordOfJustice',price:621,about:"熱い正義を抱えた主人公の剣と試練の道"},
  {name:'TaleOfTheSKY',price:1200,about:"見上げればいつでも見れる、遠い空の秘密"},
  {name:'RainbowAndArrow',price:2700,about:"カラフルな脳トレパズルゲーム！"},
  {name:'GlassClass',price:720,about:"リズムに乗ってパズルを解こう！新感覚パズル"},
]
if(document.querySelector('#gallery')!=null){
const gallery=document.querySelector('#gallery');
for(let i=0;i<game_list.length;i++){
  const content=`<div class="game_card"><h4>${game_list[i].name}</h4><img src="img/${game_list[i].name}.png"><p>￥${game_list[i].price}</p><div>`
  gallery.insertAdjacentHTML("afterbegin",content)
}
}

if(document.querySelector("#about_hidden")!=null){
const about_hidden=document.querySelector("#about_hidden");//当社について・非表示
let hidden=false;
about_hidden.addEventListener("click",()=>{

  if(hidden==false){
    hidden=true;
    document.querySelector("#about_content").innerHTML='';
    about_hidden.innerHTML="開く";
  }
  else if(hidden==true){
    hidden=false;
    document.querySelector("#about_content").innerHTML='当社は2015年に日本を中心に立ち上げられたインディーズゲーム開発チームです。<br><strong>"ゲームで世界を広げる"</strong>という目標の元、日々ゲーム開発に勤しんでいます。<br>チームに参加したい方、いつでも歓迎です。以下のメールアドレスへご連絡ください。<br>メールアドレス:example@mail.com'
    about_hidden.innerHTML="閉じる";
  }
})}
if(document.querySelector('#game_gallery')!=null){
const game_gallery=document.querySelector('#game_gallery');
for(let i=0;i<game_list.length;i++){
  const content=`<li><div class="game_card"><h4>${game_list[i].name}</h4><img src="img/${game_list[i].name}.png"><p>${game_list[i].about}</p></div></li>`
  game_gallery.insertAdjacentHTML("afterbegin",content)
}}