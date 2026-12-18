/* Word Village NPC conversations only. No changes to scoring, map or cafe logic. */
(function(){
'use strict';
const npc=[
 ['Berry','딸기 케이크를 든 고양이','food','음식과 맛','Welcome to my sweet café!','Yummy! Let’s learn food words!'],
 ['Mori','샐러드를 든 사슴','animals and nature','동물과 자연','Welcome to my forest café!','Wonderful! Let’s learn nature words!'],
 ['Lulu','버블티를 든 수달','school','학교와 배움','Welcome to my learning café!','Awesome! Let’s learn school words!'],
 ['Coco','여행하는 강아지','places and travel','장소와 여행','Welcome to my travel café!','Let’s explore new places together!'],
 ['Sunny','브런치를 든 토끼','daily routines','시간과 일상','Good morning! Welcome to my café!','Great! Let’s learn daily routine words!'],
 ['Mimi','과일 바구니를 든 여우','colors and feelings','색깔과 감정','Welcome to my colorful café!','Nice! Let’s learn colors and feelings!'],
 ['Toto','빵을 든 곰돌이','family and people','가족과 사람','Welcome to my cozy café!','Hooray! Let’s learn family words!'],
 ['Luna','아이스크림을 든 북극곰','weather and seasons','날씨와 계절','Welcome to my dreamy café!','Cool! Let’s learn weather words!'],
 ['Pangpang','선물상자를 든 라쿤','actions and games','동작과 놀이','Welcome to my play café!','Let’s play and learn action words!'],
 ['Toki','메뉴판을 든 호랑이','conversation','표현과 대화','Welcome to my talking café!','Fantastic! Let’s practice English together!']
];
const npcFiles=["NPC_01_딸기_케이크를_선보이는_고양이_파티시에.png","NPC_02_샐러드를_든_귀여운_사슴_셰프.png","NPC_03_버블티_카페의_귀여운_수달_소녀.png","NPC_04_세계_미식_탐험대_강아지_셰프.png","NPC_05_브런치_카페_토끼_셰프_소녀.png","NPC_06_과일_카페_응원_여우_마스코트.png","NPC_07_귀여운_베이커리_곰돌이_셰프.png","NPC_08_아이스크림_탐험대_북극곰_mascot.png","NPC_09_보물_선물상자를_든_윙크_라쿤_상인.png","NPC_10_귀여운_호랑이_셰프_3d_캐릭터.png"];
let current=-1,firstTime=false,selectedReply='';
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(step){
 const target=document.getElementById('studyBody');if(!target||current<0)return;
 const n=npc[current],c=(typeof CAFES!=='undefined')?CAFES[current]:null;
 const label=c?c[2]:n[0],emoji=c?c[0]:'🐾';
 const hello=firstTime?'Hi, Piki! I am '+n[0]+'. '+n[4]:'Welcome back, Piki! I am '+n[0]+'. '+n[4];
 const korean=firstTime?'안녕, 피키! 나는 '+label+'야. 우리 카페에 온 걸 환영해!':'다시 만나서 반가워, 피키! '+label+'의 카페에 잘 왔어!';
 const english=step===0?hello:n[5];
 const translation=step===0?korean:'좋아! 여기서는 '+n[3]+'에 관한 영어 단어를 함께 배워 보자!';
 const imageSrc='assets/'+encodeURIComponent(npcFiles[current]);const animalEmoji=['🐱','🦌','🦦','🐶','🐰','🦊','🐻','🐻‍❄️','🦝','🐯'][current];
 const actions=step===0?
  '<button type="button" class="primary" data-npc-reply="Hi, '+escapeHtml(n[0])+'!">Hi, '+escapeHtml(n[0])+'! 👋</button><button type="button" data-npc-reply="Nice to meet you!">Nice to meet you! 😊</button>':
  '<button type="button" class="primary" id="npcStartWords">📚 단어 공부 시작 →</button><button type="button" id="npcTalkAgain">대화 다시 하기</button>';
 target.innerHTML='<section class="npc-hello" aria-label="'+escapeHtml(label)+' NPC와 대화"><h2>💬 '+escapeHtml(label)+'와 대화하기</h2>'+
 '<div class="npc-chat"><div class="npc-portrait" role="img" aria-label="'+escapeHtml(n[1])+' 캐릭터">'+
 '<img class="npc-art" src="'+escapeHtml(imageSrc)+'" alt="'+escapeHtml(n[1])+'" loading="eager"><span class="npc-fallback" aria-hidden="true">'+animalEmoji+'</span></div>'+
 '<div class="npc-speech" aria-live="polite"><strong>🐾 '+escapeHtml(label)+' NPC</strong><div class="npc-en">'+escapeHtml(english)+'</div>'+
 '<div class="npc-ko">'+escapeHtml(translation)+'</div><button type="button" id="npcListenBtn" style="margin-top:10px">🔊 NPC 영어 듣기</button></div></div>'+
 (step===1?'<div class="npc-reply">🐥 피키: '+escapeHtml(selectedReply)+'</div>':'')+
 '<div class="npc-actions" id="npcReplyActions">'+actions+'</div>'+
 '<p class="npc-tip">NPC와 영어로 인사한 뒤 기존 단어 학습을 시작할 수 있어요.</p></section>';
 const art=target.querySelector('.npc-art');
 art.addEventListener('error',()=>{if(art.isConnected)art.classList.add('no-image')});
 target.querySelector('#npcListenBtn').addEventListener('click',()=>{
  try{if(!('speechSynthesis'in window))return;window.speechSynthesis.cancel();
   const u=new SpeechSynthesisUtterance(english);u.lang='en-US';u.rate=.85;window.speechSynthesis.speak(u)
  }catch(e){console.warn('NPC voice unavailable',e)}
 });
 if(step===0)target.querySelectorAll('[data-npc-reply]').forEach(b=>b.addEventListener('click',()=>{selectedReply=b.dataset.npcReply;render(1)}));
 else{
  target.querySelector('#npcStartWords').addEventListener('click',()=>{if(typeof showSetup==='function')showSetup()});
  target.querySelector('#npcTalkAgain').addEventListener('click',()=>render(0));
 }
}
window.showVillageNpcGreeting=(index,isFirst)=>{
 if(!Number.isInteger(index)||index<0||index>=npc.length)return;
 current=index;firstTime=!!isFirst;selectedReply='';render(0);
};
})();