// Banco de dados de idiomas e perguntas (Evita repetição de estrutura no HTML)
const translations = {
    pt: {
        title: "Agro Forte, futuro sustentável: equilíbrio entre produção e meio ambiente",
        intro: "Teste seus conhecimentos sobre como a agricultura moderna pode produzir alimentos em harmonia com a preservação do planeta!",
        submit: "Enviar Respostas",
        resultText: "Você acertou {score} de 10 perguntas!",
        questions: [
            { q: "1. O que é o Agro Sustentável?", alt: ["Produzir sem pensar no amanhã", "Produzir alimentos protegendo a natureza", "Usar apenas máquinas antigas"], correct: 1 },
            { q: "2. Qual o benefício de plantar árvores junto com a plantação?", alt: ["Ajuda a proteger o solo e os animais", "Atrapalha o crescimento das plantas", "Não serve para nada"], correct: 0 },
            { q: "3. O que a água da chuva acumulada pode fazer na fazenda?", alt: ["Estragar tudo sempre", "Ser guardada para regar as plantas depois", "Inundar a cidade"], correct: 1 },
            { q: "4. Como podemos evitar pragas de forma natural?", alt: ["Usando insetos bons que comem as pragas", "Colocando fogo na plantação", "Cobrindo tudo com plástico"], correct: 0 },
            { q: "5. O que significa rotação de culturas?", alt: ["Mudar as plantas de lugar bem rápido", "Girar os tratores no campo", "Alternar o tipo de planta para cuidar do solo"], correct: 2 },
            { q: "6. Por que o solo precisa de cuidados?", alt: ["Porque dele nascem plantas fortes e saudáveis", "Porque ele é muito bonito limpo", "Para os tratores correrem mais rápido"], correct: 0 },
            { q: "7. O que é adubo orgânico?", alt: ["Restos de alimentos e folhas que nutrem a terra", "Produtos químicos feitos em fábricas", "Pedras trituradas"], correct: 0 },
            { q: "8. Qual energia limpa pode ser usada no campo?", alt: ["Energia do carvão", "Energia do sol (solar) e do vento", "Pilhas comuns"], correct: 1 },
            { q: "9. Quem ganha com a agricultura sustentável?", alt: ["Apenas os donos das terras", "Ninguém, todos saem perdendo", "Todo o planeta, os animais e as pessoas"], correct: 2 },
            { q: "10. Qual a função das abelhas na agricultura?", alt: ["Fazer as plantas crescerem sem água", "Ajudar na polinização e gerar novos frutos", "Apenas produzir mel na floresta"], correct: 1 }
        ]
    },
    en: {
        title: "Strong Agro, Sustainable Future: Balance Between Production and Environment",
        intro: "Test your knowledge on how modern agriculture can produce food in harmony with the preservation of the planet!",
        submit: "Submit Answers",
        resultText: "You got {score} out of 10 questions correct!",
        questions: [
            { q: "1. What is Sustainable Agro?", alt: ["Producing without thinking about tomorrow", "Producing food while protecting nature", "Using only old machines"], correct: 1 },
            { q: "2. What is the benefit of planting trees next to crops?", alt: ["Helps protect soil and animals", "Hinders plant growth", "It is of no use"], correct: 0 },
            { q: "3. What can accumulated rainwater do on the farm?", alt: ["Always ruin everything", "Be saved to water plants later", "Flood the city"], correct: 1 },
            { q: "4. How can we prevent pests naturally?", alt: ["Using good insects that eat pests", "Setting the plantation on fire", "Covering everything with plastic"], correct: 0 },
            { q: "5. What does crop rotation mean?", alt: ["Moving plants around very quickly", "Spinning tractors in the field", "Alternating plant types to care for the soil"], correct: 2 },
            { q: "6. Why does soil need care?", alt: ["Because strong and healthy plants grow from it", "Because it looks nice when clean", "For tractors to drive faster"], correct: 0 },
            { q: "7. What is organic fertilizer?", alt: ["Food scraps and leaves that nourish the earth", "Chemical products made in factories", "Crushed stones"], correct: 0 },
            { q: "8. What clean energy can be used in the countryside?", alt: ["Coal energy", "Sun (solar) and wind energy", "Regular batteries"], correct: 1 },
            { q: "9. Who benefits from sustainable agriculture?", alt: ["Only landowners", "Nobody, everyone loses", "The whole planet, animals, and people"], correct: 2 },
            { q: "10. What is the role of bees in agriculture?", alt: ["Making plants grow without water", "Helping pollination and creating new fruits", "Only making honey in the forest"], correct: 1 }
        ]
    },
    es: {
        title: "Agro Fuerte, Futuro Sustentable: Equilibrio entre Producción y Medio Ambiente",
        intro: "¡Pon a prueba tus conocimientos sobre cómo la agricultura moderna puede producir alimentos en armonía con el planeta!",
        submit: "Enviar Respuestas",
        resultText: "¡Acertaste {score} de 10 preguntas!",
        questions: [
            { q: "1. ¿Qué es el Agro Sostenible?", alt: ["Producir sin pensar en el mañana", "Producir alimentos protegiendo la naturaleza", "Usar solo máquinas viejas"], correct: 1 },
            { q: "2. ¿Cuál es el beneficio de plantar árboles junto a los cultivos?", alt: ["Ayuda a proteger el suelo y los animales", "Dificulta el crecimiento de las plantas", "No sirve para nada"], correct: 0 },
            { q: "3. ¿Qué puede hacer el agua de lluvia recogida en la granja?", alt: ["Arruinar todo siempre", "Guardarse para regar las plantas luego", "Inundar la ciudad"], correct: 1 },
            { q: "4. ¿Cómo podemos evitar las plagas de forma natural?", alt: ["Usando insectos buenos que comen plagas", "Prendiendo fuego al cultivo", "Cubriendo todo con plástico"], correct: 0 },
            { q: "5. ¿Qué significa la rotación de cultivos?", alt: ["Cambiar las plantas de lugar muy rápido", "Girar los tractores en el campo", "Alternar el tipo de planta para cuidar el suelo"], correct: 2 },
            { q: "6. ¿Por que el suelo necesita cuidados?", alt: ["Porque de él nacen plantas fuertes y sanas", "Porque se ve bonito limpio", "Para que los tractores corran más rápido"], correct: 0 },
            { q: "7. ¿Qué es el abono orgánico?", alt: ["Restos de comida y hojas que nutren la tierra", "Productos químicos de fábrica", "Piedras trituradas"], correct: 0 },
            { q: "8. ¿Qué energía limpia se puede usar en el campo?", alt: ["Energía del carbón", "Energía del sol (solar) y del viento", "Baterías comunes"], correct: 1 },
            { q: "9. ¿Quién gana con la agricultura sostenible?", alt: ["Solo los dueños de las tierras", "Nadie, todos pierden", "Todo el planeta, los animales y las personas"], correct: 2 },
            { q: "10. ¿Cuál es la función de las abejas en la agricultura?", alt: ["Hacer crecer las plantas sin agua", "Ayudar en la polinización y generar frutos", "Solo hacer miel en el bosque"], correct: 1 }
        ]
    }
};

let currentLang = 'pt';
let isSpeaking = false;

// Inicializar a aplicação
window.onload = () => {
    renderQuiz();
};

// Renderizar perguntas de forma dinâmica
function renderQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = ''; // Limpa conteúdo prévio

    const data = translations[currentLang];
    
    // Atualiza Textos da Página
    document.getElementById('main-title').innerText = data.title;
    document.getElementById('intro-text').innerText = data.intro;
    document.getElementById('btn-submit').innerText = data.submit;

    // Constrói os Cards das Perguntas sem repetição de HTML manual
    data.questions.forEach((item, qIndex) => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        
        const questionTitle = document.createElement('h3');
        questionTitle.innerText = item.q;
        card.appendChild(questionTitle);

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';

        item.alt.forEach((option, oIndex) => {
            const label = document.createElement('label');
            label.className = 'option-label';

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `question-${qIndex}`;
            radio.value = oIndex;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(option));
            optionsContainer.appendChild(label);
        });

        card.appendChild(optionsContainer);
        container.appendChild(card);
    });
}

// Alterar Idioma
function changeLanguage(lang) {
    currentLang = lang;
    renderQuiz();
    document.getElementById('result').innerText = ''; // Limpa resultado antigo
}

// Alternar Modo Claro / Escuro
function toggleTheme() {
    const body = document.documentElement;
    const currentTheme = body.getAttribute('data-theme');
    const btn = document.getElementById('btn-theme');
    
    if (currentTheme === 'dark') {
        body.removeAttribute('data-theme');
        btn.innerText = "🌓 Modo Escuro";
    } else {
        body.setAttribute('data-theme', 'dark');
        btn.innerText = "🌓 Modo Claro";
    }
}

// Aumentar/Diminuir Fonte
function changeFontSize(step) {
    const root = document.documentElement;
    const currentSize = parseFloat(getComputedStyle(root).getPropertyValue('--font-size-base'));
    root.style.setProperty('--font-size-base', (currentSize + step) + 'px');
}

// Recurso Audiovisual (Leitura de Tela Nativa)
function toggleAudio() {
    const btn = document.getElementById('btn-audio');
    
    if (isSpeaking) {
        window.speechSynthesis.cancel();
        isSpeaking = false;
        btn.innerText = "🔊 Ouvir Texto";
    } else {
        const textToRead = document.getElementById('main-title').innerText + ". " + document.getElementById('intro-text').innerText;
        const utterance = new SpeechSynthesisUtterance(textToRead);
        
        // Define idioma da voz baseado na seleção atual
        if(currentLang === 'en') utterance.lang = 'en-US';
        else if(currentLang === 'es') utterance.lang = 'es-ES';
        else utterance.lang = 'pt-BR';

        utterance.onend = () => { btn.innerText = "🔊 Ouvir Texto"; isSpeaking = false; };
        
        window.speechSynthesis.speak(utterance);
        isSpeaking = true;
        btn.innerText = "🛑 Parar Áudio";
    }
}

// Recurso de Libras (Simulação Visual)
function triggerLibras() {
    const librasBox = document.getElementById('libras-container');
    librasBox.classList.toggle('hidden');
    // Em produção para o GitHub, você pode integrar o script do VLibras facilmente aqui.
}

// Calcular Resultado do Quiz
function calculateResult() {
    const data = translations[currentLang].questions;
    let score = 0;

    data.forEach((item, index) => {
        const selected = document.querySelector(`input[name="question-${index}"]:checked`);
        if (selected && parseInt(selected.value) === item.correct) {
            score++;
        }
    });

    const resultBox = document.getElementById('result');
    let msg = translations[currentLang].resultText;
    resultBox.innerText = msg.replace('{score}', score);
}
