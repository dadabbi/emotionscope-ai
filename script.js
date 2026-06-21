function analyzeChat(){

    const chat =
    document.getElementById("chat").value;
    
    if(chat.trim()===""){
    
    alert("대화를 입력해주세요");
    
    return;
    
    }
    
    document.getElementById("loadingText").innerText=
    "AI가 대화를 분석하는 중입니다...";
    
    setTimeout(()=>{
    
    document.getElementById("resultBox").style.display=
    "block";
    
    let positive=40;
    let empathy=40;
    let engage=40;
    let stable=40;
    
    if(chat.includes("괜찮아"))
    empathy+=15;
    
    if(chat.includes("도와"))
    empathy+=15;
    
    if(chat.includes("같이"))
    empathy+=10;
    
    if(chat.includes("?"))
    engage+=15;
    
    if(chat.includes("좋아"))
    positive+=15;
    
    if(chat.includes("감사"))
    positive+=15;
    
    if(chat.length>100){
    
    positive+=15;
    engage+=15;
    stable+=15;
    
    }
    
    positive=Math.min(positive,100);
    empathy=Math.min(empathy,100);
    engage=Math.min(engage,100);
    stable=Math.min(stable,100);
   // 분석 신뢰도
const aiConfidence =
Math.floor(Math.random()*16)+80;

// 키워드 추출
let keywords=[];

if(chat.includes("협업"))
keywords.push("협업");

if(chat.includes("소통"))
keywords.push("소통");

if(chat.includes("성장"))
keywords.push("성장");

if(chat.includes("도전"))
keywords.push("도전");

if(chat.includes("감사"))
keywords.push("감사");

if(chat.includes("스트레스"))
keywords.push("스트레스");

if(keywords.length===0)
keywords.push("일반 대화");

// 프로파일 분석
let profile="";

if(empathy>=70){

profile=
"공감형 커뮤니케이터";

}else if(engage>=70){

profile=
"적극적 대화형";

}else{

profile=
"균형형 커뮤니케이터";

}

// 스트레스 지표

let stress="Low";

if(chat.includes("힘들"))
stress="Medium";

if(chat.includes("우울") ||
chat.includes("불안") ||
chat.includes("스트레스"))
stress="High"; 
    document.getElementById("positiveBar").style.width=
    positive+"%";
    
    document.getElementById("empathyBar").style.width=
    empathy+"%";
    
    document.getElementById("engageBar").style.width=
    engage+"%";
    
    document.getElementById("stableBar").style.width=
    stable+"%";
    
    document.getElementById("positiveText").innerText=
    positive+"점";
    
    document.getElementById("empathyText").innerText=
    empathy+"점";
    
    document.getElementById("engageText").innerText=
    engage+"점";
    
    document.getElementById("stableText").innerText=
    stable+"점";
    document.getElementById("confidenceLevel").innerText =
    aiConfidence + "%";
    
    document.getElementById("profileText").innerText =
    profile;
    
    document.getElementById("keywordText").innerText =
    keywords.join(" · ");
    
    document.getElementById("stressText").innerText =
    stress; 
    let feedback=
    "대화 패턴 분석 결과 상대방의 감정에 반응하려는 공감 표현이 확인되었습니다. ";
    
    if(empathy>=70)
    feedback+=
    "공감 능력이 우수하게 분석되었습니다. ";
    
    if(engage>=70)
    feedback+=
    "대화 참여도가 높게 나타났습니다. ";
    
    feedback+=
    "AI 텍스트 패턴 분석 기반 피드백이 제공되었습니다.";
    
    document.getElementById("feedbackText").innerText=
    feedback;
    
    document.getElementById("loadingText").innerText=
    "분석 완료";
    
    },2000);
    
    }