// Edite as perguntas, alternativas e respostas neste array.
// "correct" deve ser o índice da alternativa correta: 0, 1, 2 ou 3.
const questions = [
  {q:"Quando é o meu aniversário?",a:["27 de outubro","27 de julho","27 de setembro","27 de fevereiro"],correct:2, foto:"fotos/pergunta01.jpeg"},
  {q:"Qual é o meu nome completo?",a:["Kleiton Sobral de Oliveira Silva","Kleiton Sobral de Oliveira Costa","Kleiton Sobral da Conceição","Kleiton Sobral Costa da Silva"],correct:1, foto:"fotos/pergunta02.jpeg"},
  {q:"Qual é o nome da minha mãe?",a:["Célia","Cláudia","Cisa","Clea"],correct:3, foto:"fotos/pergunta03.jpeg"},
  {q:"Quantos anos eu tenho?",a:["32","99","30","42"],correct:0, foto:"fotos/pergunta04.jpeg"},
  {q:"Qual é a cor dos meus olhos?",a:["Pretos","Azuis","Castanho-escuros","Vermelhos"],correct:2, foto:"fotos/pergunta05.jpeg"},
  {q:"Quantas tatuagens eu tenho?",a:["2","4","1","6"],correct:0, foto:"fotos/pergunta06.jpeg"},
  {q:"Qual é o meu hobby favorito?",a:["Jogar","Ler livros","Conversar","Tirar fotos"],correct:3, foto:"fotos/pergunta07.jpeg"},
  {q:"Qual é a minha sobremesa favorita?",a:["Bolo de chocolate","Torta de maracujá com chocolate","Pudim","Sorvete"],correct:1, foto:"fotos/pergunta08.jpeg"},
  {q:"Se você pudesse escolher um lugar para me levar, qual deles eu mais gostaria de conhecer?",a:["Praia","Shopping","Trilha","Show"],correct:2, foto:"fotos/pergunta09.jpeg"},
  {q:"Qual é a minha área de estudos em TI?",a:["Técnico em Informática","Tecnologia da Informação","Técnico em Infraestrutura","Tecnologia Intranet"],correct:1, foto:"fotos/pergunta10.jpeg"}
];

let current = 0;
let selected = Array(questions.length).fill(null);
let confirmed = Array(questions.length).fill(false);
// Adicione os caminhos das fotos no campo foto de cada pergunta acima.
// Exemplo: foto:"fotos/pergunta01.jpg"
const resultImages = {
  high: "fotos/parabens.jpeg", // 7 a 10 acertos: fotos/parabens.jpg
  mid: "fotos/medio.jpeg",  // 6 acertos: fotos/medio.jpg
  low: "fotos/baixo.jpeg"   // 0 a 5 acertos: fotos/baixo.jpg
};

const $ = id => document.getElementById(id);
function render(){
  const item = questions[current];
  $("counter").textContent = `Pergunta ${current+1} de ${questions.length}`;
  $("percent").textContent = `${Math.round(current/questions.length*100)}%`;
  $("progress").style.width = `${current/questions.length*100}%`;
  $("questionNumber").textContent = `PERGUNTA ${String(current+1).padStart(2,"0")}`;
  $("questionText").textContent = item.q;
  $("answers").innerHTML = "";
  item.a.forEach((answer,index)=>{
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = `${String.fromCharCode(65+index)}. ${answer}`;
    if(confirmed[current]){
      btn.disabled = true;
      if(index === item.correct) btn.classList.add("correct");
      else if(index === selected[current]) btn.classList.add("wrong");
    }
    else if(index === selected[current]) btn.classList.add("selected");
    btn.setAttribute("aria-pressed", String(index === selected[current]));
    btn.addEventListener("click",()=>{
      if(confirmed[current]) return;
      selected[current] = index;
      render();
    });
    $("answers").appendChild(btn);
  });
  const photo = $("questionPhoto");
  photo.onerror = () => { photo.style.display = "none"; $("photoPlaceholder").style.display = "block"; };
  if(item.foto){
    photo.src = item.foto; photo.style.display = "block"; $("photoPlaceholder").style.display="none";
  }else{
    photo.removeAttribute("src"); photo.style.display="none"; $("photoPlaceholder").style.display="block";
  }
  $("backBtn").disabled = current===0;
  $("nextBtn").disabled = selected[current]===null;
  $("nextBtn").textContent = !confirmed[current] ? "Próximo" : (current===questions.length-1 ? "Ver resultado" : "Continuar");
}
$("backBtn").addEventListener("click",()=>{if(current>0){current--;render();}});
$("nextBtn").addEventListener("click",()=>{
  if(selected[current] === null) return;
  if(!confirmed[current]){
    confirmed[current] = true;
    render();
    return;
  }
  if(current<questions.length-1){current++;render();}else showResult();
});
function showResult(){
  const score=selected.reduce((total,answer,index)=>total+(answer===questions[index].correct?1:0),0);
  $("quiz").classList.add("hidden"); $("result").style.display="block";
  let key,title,message,art;
  if(score>=7){key="high";title="Parabéns! Você me conhece muito bem!";message="Mandou muito bem! Você conhece vários detalhes sobre mim.";art="🏆";}
  else if(score===6){key="mid";title="Foi mais ou menos!";message="Você me conhece um pouco, mas ainda há bastante coisa para descobrir.";art="🙂";}
  else{key="low";title="Você ainda não me conhece muito bem!";message="Parece que ainda temos muita coisa para conversar. Você precisa descobrir mais sobre mim!";art="🤔";}
  $("resultTitle").textContent=title; $("resultMessage").textContent=message;
  $("finalScore").textContent=`Você acertou ${score} de ${questions.length} perguntas.`;
  $("resultArt").textContent=art;
  $("resultPhoto").onerror = () => { $("resultPhoto").style.display = "none"; $("resultArt").style.display = "block"; };
  if(resultImages[key]){$("resultPhoto").src=resultImages[key];$("resultPhoto").style.display="block";$("resultArt").style.display="none";}
  else{$("resultPhoto").style.display="none";$("resultArt").style.display="block";}
}
$("restartBtn").addEventListener("click",()=>{
  current=0;selected=Array(questions.length).fill(null);confirmed=Array(questions.length).fill(false);
  $("result").style.display="none";$("quiz").classList.remove("hidden");render();
});
render();
