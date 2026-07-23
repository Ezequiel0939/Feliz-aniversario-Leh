// ===============================
// ELEMENTOS
// ===============================

const intro = document.getElementById("intro");
const letterSection = document.getElementById("letterSection");
const ending = document.getElementById("ending");

const openButton = document.getElementById("openLetter");

const textContainer = document.getElementById("text");
const signature = document.querySelector(".signature");

const music = document.getElementById("music");
const stars = document.getElementById("stars");


// ===============================
// TEXTO DA CARTA
// ===============================

const letter = `

Feliz aniversário, meu amor.

Hoje é um daqueles dias que fazem o calendário valer a pena.

Porque, entre todos os dias do ano,
foi justamente hoje que o mundo ganhou você.

Eu queria estar aí.

Queria poder olhar nos seus olhos,
te abraçar,
rir de qualquer coisa boba
e desejar tudo isso pessoalmente.

Mas, por enquanto,
essas palavras terão que fazer esse papel.

...

Queria muito ta ao seu lado, mas a distância não nos permite.
Mesmo assim, quero que saiba que você foi uma pessoa incrivel na minha vida.
Sei que nunca fui alguem perfeito, muito menos o namorado ideal...

Mas saiba que você é possivelmente a garota mais linda que eu já tive o prazer de conhecer.
Amo seu cabelo, amo seus olhos, amo como você ao mesmo tempo que não parece se importar com nada, se importa com tudo.
Amo como você é inteligente, engraçada, carinhosa e amo como você é linda e gostosa kkk.
É dificil falar em palavras tudo que eu amo em você.

Eu queria muito poder fazer tudo que falei que ia fazer por mensagem, não so as safadezas (tambem)
Mas tambem em segurar sua mão enquanto a gente tivesse saindo e colocar a cabeça no seu colo so pra descansar.
Ter você na minha vida foi uma experiência, e que experiência, ein kkkkk
Mas foi otimo ficar contigo, quero poder ficar bem mais

Eu te amo muito, princesa.
Amo tanto que faria de tudo pra ter você comigo, mesmo que por um dia.
Hoje você ta fazendo aniversario e eu fico feliz por isso, afinal agora temos a mesma idade :D
Eu ainda acho que você tem mais de 300 anos, afinal a palavra "perfeição" foi criada pra definir você

Hoje era o dia que eu ia te pedir em namoro, ia aproveitar o gancho do seu aniversario
Infelizmente depois do que aconteceu, acho dificil que isso aconteça...
Mesmo assim... Eu queria saber
Você namoraria comigo, Leh?
Sei da resposta, mas mesmo assim queria perguntar. Porque a culpa disso acontecer não é sua
Me responde depois essa parte.

Ah, um curiosidade, essa musica que ta tocando agora
Ela é de um dos meus jogos favoritos, alias, sou eu tocando kkkk. mas não é por isso que eu escolhi ela.
Essa musica é o tema de mipha. Mipha era apaixonada por um garoto chamado Link, mas infelizmente o destino não permitiu que eles ficassem juntos.
Mipha morreu, mas mesmo assim ela continuou amando Link, mesmo que ele não soubesse disso.

Eu queria que você soubesse que mesmo que eu não esteja mais com você, eu continuo te amando.

Eu queria ter feito mais coisas ao seu lado.
Queria ter vivido mais momentos.
Queria ter te amado ainda mais.
Queria ter colecionado muito mais lembranças com você.

Momentos fofos...
Momentos engraçados...
Momentos completamente aleatórios...
E, claro, nossos momentos safados também. -w-

Mas, acima de tudo, eu queria que você soubesse de uma coisa.
Obrigado...
Obrigado por existir.
Obrigado por ter feito parte da minha vida.
E obrigado por me mostrar um amor que eu nunca vou esquecer.


...

Feliz aniversário, meu amor.

Espero que a vida seja tão gentil com você quanto você foi comigo.
`;


// ===============================
// ABRIR CARTA
// ===============================

openButton.addEventListener("click", () => {

    intro.style.display = "none";

    letterSection.classList.remove("hidden");

    music.play().catch(() => {});

    writeLetter();

});


// ===============================
// EFEITO MÁQUINA DE ESCREVER
// ===============================

let index = 0;

function writeLetter(){

    if(index < letter.length){

        textContainer.innerHTML += letter.charAt(index);

        index++;

        window.scrollTo({

            top:document.body.scrollHeight,

            behavior:"smooth"

        });

        setTimeout(writeLetter,50);

    }else{

        signature.classList.remove("hidden");

        setTimeout(()=>{

            ending.classList.remove("hidden");

            ending.scrollIntoView({

                behavior:"smooth"

            });

        },1800);

    }

}


// ===============================
// ESTRELAS
// ===============================

function createStars(){

    for(let i=0;i<180;i++){

        const star = document.createElement("div");

        const size = Math.random()*3+1;

        star.style.position="absolute";

        star.style.width=size+"px";
        star.style.height=size+"px";

        star.style.borderRadius="50%";

        star.style.background="white";

        star.style.opacity=Math.random();

        star.style.left=Math.random()*100+"%";
        star.style.top=Math.random()*100+"%";

        star.style.animation=`
            twinkle
            ${Math.random()*4+2}s
            infinite
            alternate
        `;

        stars.appendChild(star);

    }

}

createStars();


// ===============================
// ANIMAÇÃO DAS ESTRELAS
// ===============================

const style = document.createElement("style");

style.innerHTML = `

@keyframes twinkle{

    from{

        opacity:.2;
        transform:scale(.8);

    }

    to{

        opacity:1;
        transform:scale(1.4);

    }

}

`;

document.head.appendChild(style);