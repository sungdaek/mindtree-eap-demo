
const CH={
 mori:s=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="38" ry="36" fill="#d9c2a5"/><ellipse cx="50" cy="66" rx="26" ry="23" fill="#fbf3e6"/><circle cx="37" cy="46" r="4.5" fill="#2a2118"/><circle cx="63" cy="46" r="4.5" fill="#2a2118"/><path d="M45 54l5 6 5-6z" fill="#e8963c"/><circle cx="30" cy="57" r="5" fill="#f5b5a3" opacity=".7"/><circle cx="70" cy="57" r="5" fill="#f5b5a3" opacity=".7"/><path d="M82 60l14 6-13 6z" fill="#b89a7a"/></svg>`,
 dori:s=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100"><circle cx="22" cy="28" r="10" fill="#8a6846"/><circle cx="78" cy="28" r="10" fill="#8a6846"/><ellipse cx="50" cy="55" rx="38" ry="35" fill="#9b7653"/><ellipse cx="50" cy="65" rx="22" ry="17" fill="#ecd9c0"/><circle cx="36" cy="48" r="4.5" fill="#2a2118"/><circle cx="64" cy="48" r="4.5" fill="#2a2118"/><ellipse cx="50" cy="58" rx="6" ry="4.5" fill="#2a2118"/><path d="M44 67q6 6 12 0" stroke="#2a2118" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
 lulu:s=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M12 38l8-26 20 14z" fill="#c9602e"/><path d="M88 38l-8-26-20 14z" fill="#c9602e"/><path d="M17 33l5-14 11 8z" fill="#fff"/><path d="M83 33l-5-14-11 8z" fill="#fff"/><ellipse cx="50" cy="57" rx="39" ry="34" fill="#de7a40"/><ellipse cx="28" cy="62" rx="12" ry="10" fill="#fff"/><ellipse cx="72" cy="62" rx="12" ry="10" fill="#fff"/><ellipse cx="50" cy="66" rx="14" ry="11" fill="#fff"/><circle cx="36" cy="50" r="4.5" fill="#2a2118"/><circle cx="64" cy="50" r="4.5" fill="#2a2118"/><ellipse cx="50" cy="61" rx="5" ry="3.5" fill="#2a2118"/></svg>`,
 bami:s=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 8l8 12 12-8 2 14 14-2-5 14 13 6-11 9 8 12-14 2 2 14-13-5-6 13-10-10-10 10-6-13-13 5 2-14-14-2 8-12-11-9 13-6-5-14 14 2 2-14 12 8z" fill="#7a5c45"/><ellipse cx="50" cy="60" rx="27" ry="25" fill="#f4e3cc"/><circle cx="40" cy="55" r="4" fill="#2a2118"/><circle cx="60" cy="55" r="4" fill="#2a2118"/><ellipse cx="50" cy="64" rx="4.5" ry="3.5" fill="#2a2118"/><circle cx="33" cy="64" r="4" fill="#f5b5a3" opacity=".7"/><circle cx="67" cy="64" r="4" fill="#f5b5a3" opacity=".7"/></svg>`
};
const CNAME={mori:"뱁새 모리",dori:"수달 도리",lulu:"레서판다 루루",bami:"고슴도치 밤이"};
const CATS=[["🌿","마음·심리","일요일 밤만 되면 가슴이 답답해요"],["🩺","건강·의료","잠을 자도 피곤한데 어디서부터 확인할까요?"],["💼","직장·업무","요즘 날씨가 어두워서 기분이 축 처져요"],["🤝","인간관계","팀장님과 대화가 자꾸 어긋나요"],["👨‍👩‍👧","가족·양육","아이 등원 전쟁으로 아침마다 지쳐요"],["⚖️","법률·노무","퇴직금 중간정산이 가능한가요?"],["💰","재무·경제","대출 이자가 부담돼서 잠이 안 와요"],["☕","일상","쉬는 날에도 쉬는 것 같지 않아요"]];
const S={scr:"home",field:null,sent:false,delAsk:false,pay:false,paid:false,pick:null,region:"",more:false,
 chat:{log:[],step:-1,ans:[],busy:false,mode:"main"}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- screens ---------- */
function home(){
 return `
  <div class="orb">${pet(70)}</div>
  <h2 class="t" style="text-align:center">${S.name?esc(S.name)+" 님, ":""}오늘 하루<br>어떤 일이 있었나요</h2>
  ${homeEgg()}
  <button class="ask" data-go="chat" style="width:100%"><span>무엇이든 물어보세요…</span><span class="btn">↑</span></button>
  <div style="text-align:center">${CATS.slice(0,5).map(c=>`<button class="chip" data-act="ask" data-q="${c[2]}">${c[2]}</button>`).join("")}</div>
  <h3 class="s">오늘의 예보</h3>
  <div class="bento">
   <button class="card" data-go="rhythm" style="text-align:left"><div class="sub">리듬 알림</div><b>일요일 21시</b><div class="sub">30분 전 미리 알림</div></button>
   <button class="card" data-go="forest" style="text-align:left"><div class="sub">마인드숲</div><b>🌰 ${S.acorn} · 미션 1개</b><div class="sub">3분이면 충분해요</div></button>
   <button class="card w2 row" data-go="data" style="text-align:left"><span class="grow"><span class="sub">건강·생활 데이터</span><br><b>${Object.values(S.src).filter(Boolean).length?Object.values(S.src).filter(Boolean).length+"가지 연결됨":"수면·심박을 연결해 보세요"}</b></span><span class="sub">›</span></button>
   <button class="card w2 row" data-go="me" style="text-align:left"><span class="grow"><span class="sub">내 자기이해 기록</span><br><b>${S.records.length?S.records.length+"장의 카드가 쌓였어요":"첫 카드를 만들어 보세요"}</b></span><span class="sub">›</span></button>
  </div>`;
}

const FLOW=[
 {q:"이런 기분은 주로 언제 더 느껴지세요?",o:["피곤한 날에 더 그래요","스트레스가 많은 날이요","일요일 밤이나 월요일 아침이요"]},
 {q:"그럴 때 가장 마음에 걸리는 건 무엇인가요?",o:["해야 할 업무가 너무 많아요","사람과의 관계요","집안일·돈 문제요"]},
 {q:"그때 머릿속에 어떤 생각이 드나요?",o:["시간이 부족해 마감을 못 할까 걱정돼요","내가 부족한 건가 싶어요","열심히 해도 소용없다는 생각이요"]},
 {q:"그래서 요즘은 어떻게 하고 계세요?",o:["급한 일부터 하고 나머지는 미뤄요","늦게까지 남아서 해요","그냥 버티고 있어요"]},
 {q:"그러고 나면 몸이나 마음은 어떤가요?",o:["미룬 일이 계속 마음에 남고 지쳐요","잠을 잘 못 자요","무기력해져요"]}
];
const EXTRA=["잘 모르겠어요","이 얘기는 그만할래요"];
const FIRST={
 "요즘 날씨가 어두워서 기분이 축 처져요":"해가 짧아지는 계절에는 많은 분들이 비슷하게 느껴요. 낮에 10분이라도 바깥 빛을 쬐거나, 점심 후 가볍게 걷는 것이 도움이 될 수 있어요.",
 "일요일 밤만 되면 가슴이 답답해요":"한 주가 시작되기 전날 밤에 그런 느낌을 받는 분들이 적지 않아요. 일요일 저녁에 '내일 할 일 3가지'만 미리 적어 두거나, 잠들기 전 천천히 숨을 내쉬는 것이 도움이 될 수 있어요.\n다만 가슴 통증이나 숨참이 심하면 먼저 병원에서 몸 상태를 확인해 보세요.",
 _:"이야기해 주셔서 고마워요. 우선 지금 할 수 있는 작은 것부터 같이 살펴볼게요. 잠깐 숨을 고르고, 가장 급한 것 한 가지만 정해 보는 것이 도움이 될 수 있어요."
};
const CRISIS=/죽고\s*싶|자살|자해|사라지고\s*싶|죽이고|극단적/;
function botSay(html,opts,cls){S.chat.log.push({w:"bot",html,opts,cls})}
function chatStart(q){
 S.chat={log:[],step:-1,ans:[],busy:false,mode:"main"};
 const g=greet();botSay(g[0],g[1]);
 if(q)userSay(q);
}
function userSay(t){
 const C=S.chat; if(C.busy||!t)return;
 C.log.forEach(m=>m.opts=null);
 C.log.push({w:"me",html:esc(t)}); C.busy=true; render();
 setTimeout(()=>{C.busy=false;reply(t);render()},650);
}
function reply(t){
 const C=S.chat;
 if(CRISIS.test(t)){C.mode="safe";
  botSay(`<div class="sec" style="color:#e25b4a">지금 많이 힘드신 것 같아요</div>일반 대화는 잠시 멈출게요. 지금 바로 사람과 이야기할 수 있는 곳이 있어요.<ul class="res" style="margin:8px 0"><li><b>109</b> 자살예방 상담전화 (24시간)</li><li><b>119</b> 응급 상황</li><li><b>112</b> 즉각적인 위협</li></ul><div class="note">이 앱은 자동으로 누구에게도 연락하지 않아요. 직접 전화하시거나, 곁에 있는 사람에게 알려 주세요.</div>`,["조금 진정됐어요, 다시 이야기할게요"],"wide safe");return}
 if(C.mode==="safe"){C.mode="main";C.step=-1;C.ans=[];botSay("다시 이야기해 주셔서 고마워요. 천천히, 하고 싶은 이야기부터 해 주세요.",["요즘 날씨가 어두워서 기분이 축 처져요","일요일 밤만 되면 가슴이 답답해요"]);return}
 if(t==="이 얘기는 그만할래요"||t==="괜찮아요, 정보만 필요해요"){C.step=-1;
  botSay("알겠어요. 마음 이야기는 여기서 멈출게요. 원하실 때 언제든 다시 꺼내셔도 돼요.\n다른 궁금한 점이 있으면 편하게 물어보세요.",["퇴직금 중간정산이 가능한가요?","법률·노무 전문가 안내 보기"]);return}
 if(t==="법률·노무 전문가 안내 보기"){go("expert");return}
 if(C.step===-1&&/퇴직금|법|해고|연차|노무/.test(t)){C.mode="legal";
  botSay("퇴직금 중간정산은 법에서 정한 사유(예: 무주택자의 주택 구입, 전세보증금, 본인·가족의 장기 요양 등)에 해당할 때만 가능해요. 회사 규정과 증빙 서류도 함께 확인이 필요해요.\n\n정확한 해당 여부는 노무 전문가에게 확인하시는 것이 안전해요.\n\n혹시 이 일로 마음이 쓰이는 부분도 같이 이야기해 볼까요?",["괜찮아요, 정보만 필요해요","네, 조금 이야기해 볼게요","법률·노무 전문가 안내 보기"]);return}
 if(C.step===-1){C.topic=t;C.step=0;const f=FIRST[t]||FIRST._;
  botSay(f+"\n\n"+FLOW[0].q,[...FLOW[0].o,...EXTRA]);return}
 C.ans[C.step]=t; C.step++;
 if(C.step<FLOW.length){const ack=t==="잘 모르겠어요"?"괜찮아요, 모르는 게 자연스러워요. ":"그렇군요. ";botSay(ack+FLOW[C.step].q,[...FLOW[C.step].o,...EXTRA]);return}
 result();
}
function result(){
 const C=S.chat,lab=["언제","마음에 걸리는 것","드는 생각","하고 있는 행동","그 뒤의 몸·마음"];
 const said=C.ans.map((a,i)=>a&&a!=="잘 모르겠어요"?`<li><span class="sub">${lab[i]}</span> — "${esc(a)}"</li>`:"").join("");
 const sunday=/일요일/.test((C.topic||"")+C.ans.join());
 S.acorn+=3;S.done.chat=1;S.sessions++;S.records.unshift({id:Date.now(),seg:seg(),org:seg()==="employee"?S.org:"",topic:C.topic,ans:C.ans.slice(),hyp:null});
 botSay(`<b>🪞 오늘의 자기이해 카드</b> <span class="pill">도토리 +3</span>${rewardNote()}
 <div class="sec">① 내가 직접 말한 것</div><ul class="res"><li><span class="sub">처음 한 말</span> — "${esc(C.topic)}"</li>${said}</ul>
 <div class="sec">② AI의 조심스러운 짐작 (사실이 아닐 수 있어요)</div><div style="font-size:13px">일이 몰릴 때 '미루기 → 마음에 남음 → 지침'이 이어지는 것처럼 보여요. 맞나요?</div>
 <div class="opts" id="hyp"><button class="chip" data-act="hyp" data-v="y">맞아요</button><button class="chip" data-act="hyp" data-v="n">아니에요, 고칠게요</button></div>
 <div class="sec">③ 일반 정보</div><div style="font-size:13px">걱정과 부담이 이어지면 수면·집중·피로에 영향을 줄 수 있다고 알려져 있어요. 모든 사람에게 해당하는 것은 아니에요.</div>
 ${dataNote()}
 <div class="note"><b>꼭 알아두세요.</b> 이 카드는 내가 답한 내용을 정리한 <b>자기보고</b>예요. 진단이나 판정이 아니며, 원인과 상태를 정확히 이해하려면 <b>전문가와 함께 살펴보는 것</b>이 필요해요. 회사 EAP로 비용 부담 없이 만날 수 있어요.</div>
 <button class="btn full" data-go="expert">회사 EAP로 전문가 만나기</button>
 <button class="btn ghost full" data-go="rhythm">${sunday?"일요일 밤, 미리 알림 받기":"반복되는 시간 미리 알림 받기"}</button>
 <button class="btn ghost full" data-go="forest">3분 미션으로 가볍게 마무리</button>`,null,"wide");
 C.step=-1;
}
function chat(){
 const C=S.chat; if(!C.log.length)chatStart();
 const who=`<div class="who">${pet(22)} ${petName()}</div>`;
 return `<div class="chatwrap"><div class="msgs" id="msgs">${C.log.map(m=>m.w==="me"?`<div class="m me">${m.html}</div>`:`${who}<div class="m bot ${m.cls||""}">${m.html}</div>${m.opts?`<div class="opts">${m.opts.map(o=>`<button class="chip" data-act="say">${o}</button>`).join("")}</div>`:""}`).join("")}${C.busy?`<div class="typing">답을 쓰는 중…</div>`:""}</div>
 <form class="inp" id="f"><input id="ti" placeholder="직접 입력해도 돼요" autocomplete="off"><button class="btn">보내기</button></form></div>`;
}

const MISSIONS=[["feel","😊","오늘 감정 고르기","30초"],["good","✨","좋았던 일 하나","1분"],["rest","🫧","숨 고르기","1분"],["talk","🗣️","거절 연습 한 문장","3분"]];
const STK=["🌱","🍄","🪵","🌼","🏮","🪺","🧣","⭐"];
const CAPS=["오늘은 '충분히 했다'고 말해도 되는 날이에요.","물 한 잔 마시는 것도 나를 돌보는 일이에요.","미룬 일은 내일의 내가 도와줄 거예요.","잘하지 않아도 괜찮아요. 하고 있잖아요.","지금 어깨에 힘이 들어가 있진 않나요?"];
function forest(){
 const n=Object.keys(S.done).length;
 return `<h2 class="t">마인드숲</h2>
 <div class="nest"><span class="it" style="left:22px">${n>0?"🌱":""}</span><span class="it" style="left:62px">${n>1?"🍄":""}</span><span class="it" style="right:26px">${n>2?"🏮":""}</span><span class="it" style="right:70px;bottom:60px">${n>3?"⭐":""}</span><div class="c">${pet(96)}</div></div>
 <div class="row" style="margin-bottom:6px"><div class="grow"><b>🌰 도토리 ${S.acorn}개</b><div class="sub">${eggLine()}</div></div><button class="btn ghost" data-act="capsule">캡슐 뽑기 🎁</button></div>
 <h3 class="s">오늘의 3분 미션 <span class="sub">(하나만 해도 충분해요)</span></h3>
 <div class="ms">${MISSIONS.map(m=>`<button data-act="mission" data-m="${m[0]}" class="${S.done[m[0]]?"done":""}"><span style="font-size:22px">${m[1]}</span><b>${m[2]}</b><span class="sub">${S.done[m[0]]?"완료 ✓":m[3]+" · 🌰+3"}</span></button>`).join("")}</div>
 ${widgetBlock()}
 <h3 class="s">스티커 도감 <span class="sub">${Math.min(n*2,8)}/8</span></h3>
 <div class="stk">${STK.map((s,i)=>`<div class="${i<n*2?"":"lock"}">${s}</div>`).join("")}</div>
 <h3 class="s">이번 주 발견 카드</h3>
 <div class="card"><b>"업무가 많다"는 말을 이번 주 3번 기록했어요</b><div class="sub">기록한 날: 월·수·목 / 기록 없는 날: 화·금 (기록이 없다고 괜찮았다는 뜻은 아니에요)</div></div>
 <div class="note">🌙 며칠 쉬어도 알과 친구는 그대로 기다려요. 출석 벌점도, 뒤로 돌아가는 일도 없어요.</div>`;
}

const HM=[[1,0,0,0,0,0,0],[0,1,0,1,0,0,0],[0,0,1,0,0,0,1],[0,0,0,0,0,0,3]];
function rhythm(){
 const days=["월","화","수","목","금","토","일"],slots=["아침","낮","저녁","밤"];
 return `<h2 class="t">나의 리듬 알림</h2>
 <div class="card"><b>최근 4주, 내가 남긴 기록</b> <span class="pill">예시 데이터</span>
  <div class="hm" style="margin-top:10px"><span></span>${days.map(d=>`<span class="sub">${d}</span>`).join("")}${HM.map((r,i)=>`<span class="sub">${slots[i]}</span>`+r.map(v=>`<div class="c ${v?"l"+v:""}"></div>`).join("")).join("")}</div>
  <div class="sub" style="margin-top:8px">색이 진할수록 '답답함·걱정'을 여러 번 기록한 시간이에요. 빈칸은 기록이 없는 시간입니다.</div></div>
 <div class="card"><span class="pill">확인해 주세요</span>
  <div style="margin:6px 0"><b>일요일 밤 9시쯤</b> '가슴이 답답하다'는 기록이 4주 중 3번 있었어요. 이 시간에 자주 그런 편인가요?</div>
  ${S.confirmed?`<div class="note">✓ 내가 확인한 반복 시간이에요. <button data-act="unconfirm" style="text-decoration:underline">고치기</button></div>`:`<button class="chip" data-act="confirm">맞아요</button><button class="chip" data-act="deny">아니에요</button>`}</div>
 <div class="card"><div class="row"><div class="grow"><b>미리 알림 받기</b><div class="sub">일요일 ${S.lead===30?"오후 8:30":"오후 8:00"} · 그 시간이 오기 전에</div></div><button class="sw2 ${S.alarm?"on":""}" data-act="alarm" aria-label="알림"></button></div>
  <div style="margin-top:8px">${[30,60].map(v=>`<button class="chip" data-act="lead" data-v="${v}" style="${S.lead===v?"border-color:var(--pri);font-weight:700":""}">${v===30?"30분 전":"1시간 전"}</button>`).join("")}</div>
  <div class="sub" style="margin:12px 0 5px">잠금화면에는 이렇게만 보여요</div>
  <div class="lock"><small>MindTree · 지금</small><div>잠깐 쉬어갈 시간이에요 🌿</div></div>
  <div class="note">알림 문구에는 고민 내용이나 상담 관련 단어가 들어가지 않아요. 알림은 언제든 끌 수 있어요.</div></div>
 <h3 class="s">알림을 누르면 열리는 대처 카드</h3>
 <div class="card" style="padding:6px 14px">
  <div class="cope"><i>1</i><div><b>길게 내쉬기 1분</b><div class="sub">4초 들이쉬고 6초 내쉬기를 6번</div></div></div>
  <div class="cope"><i>2</i><div><b>지금 여기로 돌아오기</b><div class="sub">보이는 것 5개, 들리는 것 3개를 천천히 세어 보기</div></div></div>
  <div class="cope"><i>3</i><div><b>내일 할 일 3개만 적기</b><div class="sub">머릿속 목록을 종이로 옮겨 두기</div></div></div>
  <div class="cope"><i>4</i><div><b>그래도 계속되면</b><div class="sub">반복되는 어려움은 전문가와 함께 살펴보는 것이 좋아요</div></div></div>
 </div>
 <button class="btn full" data-act="breath">지금 1분 숨 고르기 해보기</button>
 <button class="btn ghost full" data-go="expert">전문가와 이야기해 보기</button>
 <div class="note">심한 가슴 통증·숨참·어지러움이 있으면 알림을 기다리지 말고 119나 가까운 병원을 이용하세요.</div>`;
}

const FIELDS=[["psy","🌿","심리상담"],["med","🩺","의료"],["law","⚖️","법률"],["labor","📄","노무"],["fin","💰","재무"],["fam","👨‍👩‍👧","가족상담"]];
function expert(){
 if(S.pay&&!S.sent)return payUI();
 if(S.sent)return `<h2 class="t">신청이 접수됐어요</h2>
 <div class="steps"><span class="on">접수</span><span>운영자 확인</span><span>전문가 배정</span><span>일정 안내</span></div>
 <div class="card"><b>${FIELDS.find(f=>f[0]===S.field)[2]} · 접수 완료${S.paid?" (시연 결제)":""}</b>${S.pick&&typeof EXPERTS!=="undefined"&&EXPERTS.find(e=>e.id===S.pick)?`<div class="sub">희망 센터: ${esc(EXPERTS.find(e=>e.id===S.pick).name)}</div>`:""}<div class="sub" style="margin-top:4px">아직 예약이 확정된 것은 아니에요. 마인드트리 운영자가 확인한 뒤 배정 결과와 일정을 앱으로 알려드려요.</div></div>
 <div class="note">🔒 회사(인사 담당자)는 내가 신청했다는 사실도, 상담 내용도 볼 수 없어요.</div>
 <div class="card"><b>문의</b><div class="sub">031-778-7462 · growth@mindtree7.com</div></div>
 <button class="btn ghost full" data-act="resetx">처음으로</button>`;
 return `<h2 class="t">전문가와 함께<br>살펴보기</h2>
 ${planCard()}
 <div class="note" style="margin-bottom:10px">챗봇에서 정리한 내용은 <b>자기보고</b>라서 한계가 있어요. 전문가는 같은 이야기를 더 정확하고 안전하게 함께 살펴봐 줄 수 있어요.</div>
 <h3 class="s">1. 어떤 도움이 필요하세요?</h3>
 <div class="fld">${FIELDS.map(f=>`<button data-act="field" data-f="${f[0]}" class="${S.field===f[0]?"on":""}"><em>${f[1]}</em>${f[2]}</button>`).join("")}</div>
 ${S.field?expList():""}
 <h3 class="s">2. 전문가에게 전달할 내용 (내가 선택)</h3>
 <div class="card">
  <label class="ck"><input type="checkbox" checked> <span>상담 희망 분야와 연락 방법</span></label>
  <label class="ck"><input type="checkbox"> <span>자기이해 카드 요약 <span class="sub">(선택)</span></span></label>
  <label class="ck"><input type="checkbox"> <span>반복 시간 기록 <span class="sub">(선택)</span></span></label>
  <label class="ck"><input type="checkbox"> <span>연결한 건강 데이터 요약 <span class="sub">(선택)</span></span></label>
  <div class="sub">챗봇 대화 원문은 전달되지 않아요.</div></div>
 <div class="note">🔒 회사(인사 담당자)는 내가 신청했다는 사실도, 상담 내용도 볼 수 없어요.</div>
 <button class="btn full" data-act="send" style="${S.field?"":"opacity:.4"}">${left()>0?"동의하고 신청하기 (무료)":"동의하고 결제 단계로"}</button>
 <div class="sub" style="text-align:center;margin-top:8px">신청 후 운영자 확인 → 배정 → 일정 안내 순서로 진행돼요</div>`;
}

/* ---------- render ---------- */
/* ---------- 저장 (시연 단계: 이 기기의 브라우저에만 저장) ---------- */
const KEY="mindtree.v1";
const KEEP=["onb","name","seg","org","ch","hatched","petName","sessions","used","src","acorn","done","alarm","confirmed","lead","records"];
const DEF={onb:false,name:"",seg:"",org:"",ch:"mori",hatched:false,petName:"",sessions:0,used:0,src:{},acorn:0,done:{},alarm:false,confirmed:false,lead:30,records:[]};
function load(){Object.assign(S,JSON.parse(JSON.stringify(DEF)));try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}}
function save(){try{const o={};KEEP.forEach(k=>o[k]=S[k]);localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
const LAB=["언제","마음에 걸리는 것","드는 생각","하고 있는 행동","그 뒤의 몸·마음"];

/* ---------- 처음 안내 ---------- */
/* ---------- 내 기록 ---------- */
function me(){
 const recs=S.records.map(r=>`<div class="card"><div class="row"><b class="grow"><span class="pill">${SEGN[r.seg||"personal"]}${r.org?" · "+esc(r.org):""}</span> ${new Date(r.id).toLocaleDateString("ko-KR",{month:"long",day:"numeric",weekday:"short"})}</b><button class="sub" data-act="delrec" data-id="${r.id}" style="text-decoration:underline">삭제</button></div>
 <div class="sec">내가 직접 말한 것</div><ul class="res"><li>"${esc(r.topic)}"</li>${r.ans.map((a,i)=>a&&a!=="잘 모르겠어요"?`<li><span class="sub">${LAB[i]}</span> — "${esc(a)}"</li>`:"").join("")}</ul>
 <div class="sec">AI의 짐작</div><div class="sub">${r.hyp==="y"?"내가 맞다고 확인했어요":r.hyp==="n"?"내가 아니라고 해서 지웠어요":"아직 확인하지 않았어요"}</div></div>`).join("");
 return `<h2 class="t">내 자기이해 기록</h2>
 <div class="note" style="margin:0 0 12px">이 기록은 나만 볼 수 있어요. 회사(인사 담당자)는 볼 수 없어요. 지금은 시연 단계라 이 기기에만 저장돼요.</div>
 ${recs||`<div class="card"><b>아직 기록이 없어요</b><div class="sub">마음대화를 마치면 자기이해 카드가 여기에 쌓여요.</div><button class="btn full" data-go="chat">마음대화 시작</button></div>`}
 <h3 class="s">설정</h3>
 <div class="card"><div class="row"><div class="grow"><b>이용 유형</b><div class="sub">${SEGN[seg()]}${seg()==="employee"&&S.org?" · 기관 코드 "+esc(S.org):""} · 기록은 유형별로 구분해 저장돼요</div></div></div></div>
 <div class="card"><div class="row"><div class="grow"><b>건강·생활 데이터</b><div class="sub">${Object.values(S.src).filter(Boolean).length}가지 연결됨</div></div><button class="btn ghost" data-go="data">관리</button></div></div>
 <div class="card"><div class="row"><div class="grow"><b>함께하는 친구</b><div class="sub">${petName()} · ${eggLine()}</div></div>${S.hatched?`<button class="btn ghost" data-act="hatch">바꾸기</button>`:""}</div></div>
 <div class="card"><div class="row"><div class="grow"><b>리듬 알림</b><div class="sub">${S.alarm?"켜짐":"꺼짐"}</div></div><button class="btn ghost" data-go="rhythm">설정</button></div></div>
 <div class="card">${S.delAsk?`<b>모든 기록과 설정을 지울까요?</b><div class="sub">지운 뒤에는 되돌릴 수 없어요.</div><div style="margin-top:8px"><button class="btn" data-act="delall">모두 지우기</button> <button class="btn ghost" data-act="delcancel">취소</button></div>`:`<div class="row"><div class="grow"><b>내 기록 모두 지우기</b><div class="sub">대화 기록, 도토리, 설정을 처음 상태로</div></div><button class="btn ghost" data-act="delask">지우기</button></div>`}</div>`;
}

/* ---------- 설정값 (운영 정책 확정 후 바꾸는 곳) ---------- */
const HATCH={crack:1,hatch:3};                       // 상담 몇 회에 알에 금이 가고, 몇 회에 깨어나는지
const PLAN={employee:{free:6},personal:{free:1},price:"50,000원"}; // 무료 전문가 연결 횟수와 예시 금액
const DEMO={sleep:[5.2,6.1,4.8,7.0,5.5,6.3,5.1],hr:[71,74,78,69,73,72,77],act:[4.2,6.8,3.1,8.4,5.0,7.2,3.9],usage:[1.2,0.4,1.8,0.3,1.1,0.6,1.6]};
const SOURCES=[
 {k:"sleep",ic:"🌙",n:"수면",how:"Apple 건강 · 헬스 커넥트",unit:"시간",d:"잠든 시간과 깬 시간"},
 {k:"hr",ic:"💓",n:"심박수",how:"워치·밴드 → Apple 건강 · 헬스 커넥트",unit:"회/분",d:"안정 시 심박"},
 {k:"act",ic:"👟",n:"걸음·활동",how:"Apple 건강 · 헬스 커넥트",unit:"천 걸음",d:"걸음 수, 운동 시간"},
 {k:"usage",ic:"📱",n:"늦은 밤 휴대폰 사용",how:"안드로이드만 가능 (사용 기록 접근 허용)",unit:"시간",d:"밤 11시 이후 사용 시간"},
 {k:"search",ic:"🔎",n:"검색 기록",no:"다른 앱의 검색 기록은 휴대폰이 접근을 막아요.",alt:"이 앱 안에서 묻고 찾아본 내용만 사용해요."},
 {k:"shop",ic:"🛒",n:"쇼핑 기록",no:"쇼핑 앱의 구매 내역은 가져올 수 없어요.",alt:"\"요즘 소비가 늘었나요?\" 같은 질문에 직접 답하는 방식으로 대신해요."}];
const avg=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);

/* ---------- 알과 친구 (보상) ---------- */
const EGG=(s,st)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="30" ry="38" fill="#fff6e8" stroke="#e8d5bd" stroke-width="2"/><circle cx="40" cy="42" r="5" fill="#fbe0d6"/><circle cx="60" cy="68" r="6" fill="#d9efe9"/><circle cx="59" cy="34" r="3" fill="#fde9b8"/>${st>0?'<path d="M28 54l8 6 7-8 8 8 7-7 10 6" fill="none" stroke="#b89a7a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>':""}${st>1?'<path d="M43 52l-3-11 6-6M58 53l4-10" fill="none" stroke="#b89a7a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>':""}</svg>`;
function stage(){return S.hatched?3:S.sessions>=HATCH.hatch?2:S.sessions>=HATCH.crack?1:0}
function pet(s){return S.hatched?CH[S.ch](s):EGG(s,stage())}
function petName(){return S.hatched?esc(S.petName||CNAME[S.ch].split(" ")[1]):"마음알"}
function eggLine(){const st=stage();
 if(st===3)return `${petName()}와 함께한 상담 ${S.sessions}회`;
 if(st===2)return "알이 깨어나려 해요!";
 if(st===1)return `알에 금이 갔어요. 상담 ${HATCH.hatch-S.sessions}회 더 하면 깨어나요`;
 return `상담 ${HATCH.crack}회를 마치면 알에 금이 가요`}
function homeEgg(){return `<div class="sub" style="text-align:center;margin:-6px 0 4px">${eggLine()}${stage()===2?` <button class="btn" data-act="hatch" style="margin-left:6px;padding:6px 12px">알 깨우기</button>`:""}</div>`}
function rewardNote(){
 if(S.hatched)return "";
 if(S.sessions>=HATCH.hatch)return `<div class="note">🐣 <b>보상 2</b> · 알이 깨어났어요! <button data-act="hatch" style="text-decoration:underline;font-weight:700">만나러 가기</button></div>`;
 if(S.sessions>=HATCH.crack)return `<div class="note">🥚 <b>보상 1</b> · 알에 금이 가기 시작했어요. 상담 ${HATCH.hatch-S.sessions}회 더 하면 깨어나요.</div>`;
 return ""}
function hatchUI(){
 $("ov").innerHTML=`<div class="ov"><div style="max-width:340px;width:100%"><div style="opacity:.85">${S.hatched?"친구 정보 바꾸기":"상담 "+HATCH.hatch+"회 달성"}</div><b style="font-size:21px">${S.hatched?"이름과 모습을 바꿀 수 있어요":"알이 깨어났어요!"}</b><div style="margin:6px 0 12px;opacity:.85">누가 나왔는지 고르고 이름을 지어 주세요</div>
 <div class="row" style="gap:4px;justify-content:center">${Object.keys(CH).map(k=>`<button data-act="hpick" data-k="${k}" style="border-radius:14px;padding:6px 4px;background:${S.ch===k?"rgba(255,255,255,.28)":"transparent"}">${CH[k](58)}<div style="font-size:11px">${CNAME[k].split(" ")[0]}</div></button>`).join("")}</div>
 <input id="pname" maxlength="8" placeholder="이름 (8자 이내)" value="${esc(S.petName||"")}" autocomplete="off" style="margin-top:14px;width:100%;padding:11px 14px;border-radius:99px;border:0;font:inherit;text-align:center">
 <button class="btn full" data-act="hdone" style="background:#fff;color:#2b2523">이 이름으로 할게요</button></div></div>`}
function widgetBlock(){
 const line=stage()===3?"오늘 3분 미션, 같이 할까요?":eggLine();
 return `<h3 class="s">폰 홈 화면 위젯 <span class="sub">(미리보기)</span></h3>
 <div class="wdg"><div class="wbox">${pet(54)}<div><b>${petName()}</b><div>${line}</div></div></div></div>
 <div class="sub" style="margin-top:6px">앱을 열지 않아도 홈 화면에서 알과 친구의 상태를 볼 수 있어요. 고민 내용은 위젯에 나오지 않아요. 실제 위젯은 휴대폰 앱으로 만들 때 들어가요.</div>`}

/* ---------- 처음 안내 ---------- */
function onboard(){
 const segb=(v,t,s)=>`<button class="chip ${S.seg===v?"on":""}" data-act="seg" data-v="${v}" style="flex:1;border-radius:14px;margin:0;padding:11px 12px"><b>${t}</b><br><span class="sub">${s}</span></button>`;
 return `<div style="text-align:center;margin-top:18px"><div class="orb">${EGG(74,0)}</div></div>
 <h2 class="t" style="text-align:center">반가워요.<br>시작 전에 세 가지만 알려드릴게요</h2>
 <div class="card" style="padding:6px 14px">
  <div class="cope"><i>1</i><div><b>진단하지 않아요</b><div class="sub">내가 말한 내용을 함께 정리하는 자기보고예요. 정확한 이해는 전문가와 함께할 때 가능해요.</div></div></div>
  <div class="cope"><i>2</i><div><b>회사는 볼 수 없어요</b><div class="sub">대화와 기록은 나만 볼 수 있어요. 인사 담당자에게 전달되지 않아요.</div></div></div>
  <div class="cope"><i>3</i><div><b>급할 때는 바로 전화하세요</b><div class="sub">자살예방 상담 109 · 응급 119 · 위협 112. 이 앱은 자동으로 연락하지 않아요.</div></div></div>
 </div>
 <h3 class="s">어떻게 이용하시나요?</h3>
 <div class="row" style="gap:8px;align-items:stretch">${segb("personal","개인으로 이용","누구나 바로 시작")}${segb("employee","회사·기관 직원","소속 기관의 EAP 지원")}</div>
 ${S.seg==="employee"?`<div class="inp" style="border:0;padding:8px 0 0"><input id="org" maxlength="12" placeholder="기관 코드 (시연: 아무 글자나 입력)" value="${esc(S.org)}" autocomplete="off"></div><div class="sub" style="margin-top:4px">기관 코드는 지원 범위를 확인하는 데만 써요.</div>`:""}
 <h3 class="s">뭐라고 불러드릴까요? <span class="sub">(선택)</span></h3>
 <div class="inp" style="border:0;padding:0"><input id="nick" maxlength="10" placeholder="별명 (10자 이내)" value="${esc(S.name)}" autocomplete="off"></div>
 <div class="card row" style="margin-top:14px">${EGG(46,1)}<div class="grow"><b>상담을 이어가면 알이 깨어나요</b><div class="sub">${HATCH.crack}회: 알에 금이 가요 · ${HATCH.hatch}회: 친구가 나오고 이름을 지어요</div></div></div>
 <button class="btn full" data-act="start" style="margin-top:8px;padding:13px;${S.seg?"":"opacity:.4"}">${S.seg?"확인했어요, 시작할게요":"이용 방법을 골라 주세요"}</button>`;
}

/* ---------- 건강·생활 데이터 연결 ---------- */
function data(){
 const bars=(a)=>{const mx=Math.max(...a);return `<div class="bars">${a.map(v=>`<i style="height:${Math.round(v/mx*100)}%"></i>`).join("")}</div>`};
 return `<h2 class="t">건강·생활 데이터 연결</h2>
 <div class="note" style="margin:0 0 12px">연결은 선택이에요. 항목마다 따로 켜고 끌 수 있고, 끄면 가져온 데이터도 지워요. 나만 볼 수 있고 회사에 전달되지 않아요.<br><b>시연 화면</b>이라 실제 휴대폰 데이터가 아닌 예시 값이 보여요.</div>
 ${SOURCES.map(s=>s.no?`<div class="card"><div class="row"><span style="font-size:22px">${s.ic}</span><div class="grow"><b>${s.n}</b> <span class="pill" style="color:var(--sub)">가져올 수 없음</span><div class="sub">${s.no}</div></div></div><div class="note">대신: ${s.alt}</div></div>`
 :`<div class="card"><div class="row"><span style="font-size:22px">${s.ic}</span><div class="grow"><b>${s.n}</b><div class="sub">${s.d} · ${s.how}</div></div><button class="sw2 ${S.src[s.k]?"on":""}" data-act="src" data-k="${s.k}" aria-label="${s.n} 연결"></button></div>
 ${S.src[s.k]?`${bars(DEMO[s.k])}<div class="sub">최근 7일 평균 ${avg(DEMO[s.k])} ${s.unit} <span class="pill">예시</span></div>`:""}</div>`).join("")}
 <h3 class="s">이 데이터는 이렇게 써요</h3>
 <div class="card" style="padding:6px 14px">
  <div class="cope"><i>1</i><div><b>대화의 실마리로만</b><div class="sub">"어젯밤 잠이 짧았네요, 오늘은 어떠세요?"처럼 묻는 데 써요. 숫자만 보고 마음 상태를 판단하지 않아요.</div></div></div>
  <div class="cope"><i>2</i><div><b>자기이해 카드의 참고 정보로</b><div class="sub">내가 말한 것과 구분해서 따로 보여드려요.</div></div></div>
  <div class="cope"><i>3</i><div><b>전문가에게는 내가 고른 것만</b><div class="sub">신청할 때 전달 여부를 직접 선택해요.</div></div></div>
 </div>`;
}
function greet(){
 const sl=S.src.sleep?`\n\n연결하신 수면 기록을 보니 어젯밤은 ${DEMO.sleep[6]}시간 정도 주무셨네요. 오늘 컨디션은 어떠세요?`:"";
 return [`안녕하세요${S.hatched?", "+petName()+"예요":""} 🌿\n무엇이든 편하게 물어보세요. 저는 진단을 내리지 않고, 말씀해 주신 내용을 함께 정리해 드려요.${sl}`,
  [...(S.src.sleep?["잠을 잘 못 자서 피곤해요"]:[]),"요즘 날씨가 어두워서 기분이 축 처져요","일요일 밤만 되면 가슴이 답답해요","퇴직금 중간정산이 가능한가요?"]]}
function dataNote(){
 const on=SOURCES.filter(s=>!s.no&&S.src[s.k]);if(!on.length)return "";
 return `<div class="sec">④ 연결한 데이터 (참고)</div><div style="font-size:13px">최근 7일 평균 — ${on.map(s=>`${s.n} ${avg(DEMO[s.k])} ${s.unit}`).join(" · ")}. 참고용 숫자이며, 지금 마음의 원인이라고 단정하지 않아요.</div>`}

/* ---------- 이용 유형과 전문가 연결 비용 ---------- */
const SEGN={personal:"개인 이용",employee:"회사·기관 직원"};
function seg(){return S.seg||"personal"}
function left(){return Math.max(0,PLAN[seg()].free-S.used)}
function planCard(){const emp=seg()==="employee",q=PLAN[seg()].free;
 return `<div class="card" style="background:var(--soft)"><span class="pill">${emp?"회사 EAP 지원":"개인 이용"}</span><div style="margin-top:6px"><b>${left()>0?`무료 전문가 연결 ${left()}회 남음`:"무료 횟수를 모두 썼어요"}</b> <span class="sub">(${emp?"예시 계약: 연 "+q+"회":"예시: 첫 "+q+"회 무료"})</span></div><div class="sub">${left()>0?"이번 신청은 본인부담이 없어요.":"이번 연결부터는 1회 "+PLAN.price+"이에요 (예시 금액)."} 대면 · 화상 · 전화</div></div>`}
function expList(){
 const all=(typeof EXPERTS==="undefined"?[]:EXPERTS).filter(e=>e.fields.includes(S.field));
 if(!all.length)return `<h3 class="s">이 분야 전문가</h3><div class="card"><b>운영자가 찾아 연결해 드려요</b><div class="sub">이 분야는 아직 앱에 목록이 없어요. 신청하시면 마인드트리 운영자가 맞는 전문가를 확인해 안내해 드려요.</div></div>`;
 const regions=[...new Set(all.map(e=>e.region))];
 const list=all.filter(e=>!S.region||e.region===S.region),n=S.more?list.length:5;
 return `<h3 class="s">전국상담센터 <span class="sub">(고르지 않아도 돼요)</span></h3>
 <select id="rg" class="sel" aria-label="지역 선택"><option value="">전체 지역</option>${regions.map(r=>`<option ${S.region===r?"selected":""}>${esc(r)}</option>`).join("")}</select>
 <div class="card" style="padding:4px 14px">${list.slice(0,n).map(e=>`<button class="pro" data-act="pick" data-id="${esc(e.id)}" style="width:100%;text-align:left"><div class="av" style="${S.pick===e.id?"background:var(--pri);color:#fff":""}">${S.pick===e.id?"✓":esc(e.name.slice(0,1))}</div><div class="grow"><small>${esc(e.region)} ${esc(e.area)}${S.pick===e.id?" · 희망 센터로 선택함":""}</small><div><b>${esc(e.name)}</b></div><div class="sub">${esc(e.topics.slice(0,5).join(" · "))}</div>${S.pick===e.id&&e.intro?`<div class="sub" style="margin-top:4px;color:var(--ink)">${esc(e.intro)}</div>`:""}</div></button>`).join("")||`<div class="sub" style="padding:12px 0">이 지역에는 아직 등록된 곳이 없어요.</div>`}</div>
 ${list.length>n?`<button class="btn ghost full" data-act="more">더 보기</button>`:""}`}
function payUI(){const f=FIELDS.find(f=>f[0]===S.field);
 return `<h2 class="t">결제 확인</h2>
 <div class="card"><div class="row"><span class="grow">${f[2]} 전문가 연결 1회</span><b>${PLAN.price}</b></div><div class="sub" style="margin-top:6px">예시 금액이에요. 실제 금액과 환불 기준은 운영 정책이 정해진 뒤 표시돼요.</div></div>
 <div class="note">시연 화면이에요. 버튼을 눌러도 실제로 결제되지 않아요.</div>
 <button class="btn full" data-act="pay">결제하고 신청하기 (시연)</button>
 <button class="btn ghost full" data-act="resetx">취소</button>`}

/* ---------- 화면 그리기 ---------- */
const SCR={home,chat,forest,rhythm,expert,me,data};
const NAV=[["home","🏠","홈"],["chat","💬","마음대화"],["forest","🌳","마인드숲"],["rhythm","⏰","리듬 알림"],["expert","🤝","전문가"]];
const WM=`<div class="wm"><i></i>MiNDTREE</div>`;
function render(){
 const scr=$("scr");
 if(!S.onb){$("hdr").innerHTML=WM;$("nav").innerHTML="";$("side").innerHTML=WM;scr.className="scr";scr.innerHTML=onboard();scr.dataset.s="onb";return}
 const top=scr.scrollTop,same=scr.dataset.s===S.scr;
 scr.className="scr"+(S.scr==="chat"?" chatmode":"");
 scr.innerHTML=SCR[S.scr]();scr.dataset.s=S.scr;scr.scrollTop=same?top:0;
 const ms=$("msgs");if(ms)ms.scrollTop=ms.scrollHeight;
 const title={chat:"마음대화",forest:"마인드숲",rhythm:"리듬 알림",expert:"전문가 연결",me:"내 기록",data:"데이터 연결"}[S.scr];
 $("hdr").innerHTML=S.scr==="home"?`<div style="flex:1">${WM}</div><span class="ic">EAP</span><button data-go="me" aria-label="내 기록" style="font-size:19px">👤</button>`:`<button class="bk" data-go="home" aria-label="홈으로">‹</button><div class="ttl">${title}</div>`;
 const items=NAV.map(n=>`<button class="${S.scr===n[0]?"on":""}" data-go="${n[0]}"><em>${n[1]}</em>${n[2]}</button>`).join("");
 $("nav").innerHTML=items;
 $("side").innerHTML=WM+`<div class="sidenav">${items}<button class="${S.scr==="me"?"on":""}" data-go="me"><em>👤</em>내 기록</button><button class="${S.scr==="data"?"on":""}" data-go="data"><em>🔗</em>데이터 연결</button></div><div class="sidefoot">급할 때는 109 · 119 · 112<br>문의 031-778-7462</div>`;
 save();
}
document.addEventListener("input",e=>{if(e.target.id==="nick")S.name=e.target.value.slice(0,10);if(e.target.id==="org")S.org=e.target.value.slice(0,12);if(e.target.id==="pname")S.petName=e.target.value.slice(0,8)});
function go(s){S.scr=s;render()}
function toast(html){$("ov").innerHTML=`<div class="ov"><div>${html}<br><button class="btn" data-act="close" style="margin-top:18px;background:#8ee6c8;color:#0e1615">닫기</button></div></div>`}
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-go],[data-act]");if(!t)return;
 if(t.dataset.go)return go(t.dataset.go);
 const a=t.dataset.act;
 if(a==="ask"){S.scr="chat";chatStart(t.dataset.q);return render()}
 if(a==="pickchat"){S.ch=t.dataset.k;S.scr="chat";chatStart();return render()}
 if(a==="say")return userSay(t.textContent);
 if(a==="start"){if(!S.seg)return;S.onb=true;S.name=S.name.trim();S.org=S.seg==="employee"?(S.org.trim()||"시연기관"):"";return render()}
 if(a==="seg"){S.seg=t.dataset.v;return render()}
 if(a==="hatch")return hatchUI();
 if(a==="hpick"){S.ch=t.dataset.k;return hatchUI()}
 if(a==="hdone"){S.hatched=true;S.petName=(S.petName||"").trim();$("ov").innerHTML="";return render()}
 if(a==="src"){S.src[t.dataset.k]=!S.src[t.dataset.k];return render()}
 if(a==="pick"){S.pick=S.pick===t.dataset.id?null:t.dataset.id;return render()}
 if(a==="more"){S.more=true;return render()}
 if(a==="pay"){S.used++;S.paid=true;S.sent=true;S.pay=false;return render()}
 if(a==="delrec"){S.records=S.records.filter(r=>String(r.id)!==t.dataset.id);return render()}
 if(a==="delask"){S.delAsk=true;return render()}
 if(a==="delcancel"){S.delAsk=false;return render()}
 if(a==="delall"){try{localStorage.removeItem(KEY)}catch(e){}load();S.delAsk=false;S.scr="home";S.chat.log=[];return render()}
 if(a==="hyp"){if(S.records[0]){S.records[0].hyp=t.dataset.v;save()}const h=$("hyp");h.outerHTML=`<div class="note">${t.dataset.v==="y"?"✓ 내가 확인한 내용으로 저장했어요.":"알겠어요. 이 짐작은 지웠어요. 내 기록에서 직접 고쳐 쓸 수 있어요."}</div>`;S.chat.log[S.chat.log.length-1].html=$("msgs").querySelector(".m.wide:last-of-type").innerHTML;return}
 if(a==="capsule")return toast(`<div style="font-size:44px">🎁</div><div style="font-size:17px;margin-top:10px;font-weight:700">"${CAPS[Math.floor(Math.random()*CAPS.length)]}"</div>`);
 if(a==="mission"){const m=t.dataset.m;if(m==="rest"&&!S.done[m])return breath(m);if(!S.done[m]){S.done[m]=1;S.acorn+=3;toast(`<div style="font-size:44px">🌰</div><div style="font-size:17px;margin-top:8px;font-weight:700">미션 완료! 도토리 +3</div><div style="opacity:.8;margin-top:6px">둥지에 새 소품이 놓였어요</div>`)}return render()}
 if(a==="breath")return breath();
 if(a==="close"){$("ov").innerHTML="";return render()}
 if(a==="bdone"){if(t.dataset.m){S.done[t.dataset.m]=1;S.acorn+=3}$("ov").innerHTML="";return render()}
 if(a==="char"){S.ch=t.dataset.k;return render()}
 if(a==="confirm"){S.confirmed=true;S.alarm=true;return render()}
 if(a==="deny"){S.confirmed=false;S.alarm=false;toast("알겠어요. 이 시간은 반복 시간에서 뺐어요.<br>알림도 보내지 않을게요.");return}
 if(a==="unconfirm"){S.confirmed=false;return render()}
 if(a==="alarm"){S.alarm=!S.alarm;return render()}
 if(a==="lead"){S.lead=+t.dataset.v;return render()}
 if(a==="field"){S.field=t.dataset.f;S.pick=null;S.more=false;return render()}
 if(a==="send"){if(!S.field)return;if(left()>0){S.used++;S.paid=false;S.sent=true}else S.pay=true;return render()}
 if(a==="resetx"){S.sent=false;S.pay=false;S.field=null;S.pick=null;S.more=false;return render()}
});
document.addEventListener("submit",e=>{e.preventDefault();const i=$("ti");if(i&&i.value.trim())userSay(i.value.trim())});
function breath(m){$("ov").innerHTML=`<div class="ov"><div><b style="font-size:17px">4초 들이쉬고, 6초 내쉬어요</b><div class="breath"></div><div style="opacity:.8">원이 커질 때 들이쉬고, 작아질 때 내쉬세요</div><button class="btn" data-act="bdone" ${m?`data-m="${m}"`:""} style="margin-top:18px;background:#8ee6c8;color:#0e1615">마쳤어요</button></div></div>`}
load();
render();
document.addEventListener("change",e=>{if(e.target.id==="rg"){S.region=e.target.value;S.more=false;render()}});
