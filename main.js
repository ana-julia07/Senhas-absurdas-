// Data: Lista das senhas absurdas comuns
const absurdPasswords = [
    { rank: 1, password: "123456", title: "A Clássica Preguiça", desc: "A campeã mundial incontestável. Usar isso é o equivalente a deixar a porta da frente aberta com um tapete escrito 'Bem-vindo, Hacker'.", tip: "Use frases longas misturando palavras que não têm conexão entre si." },
    { rank: 2, password: "password", title: "A Literal", desc: "O indivíduo que usa 'password' (ou 'senha') entendeu o conceito do campo no formulário, mas falhou tragicamente na execução de segurança.", tip: "Nunca use termos de dicionário ou o próprio nome do campo como credencial." },
    { rank: 3, password: "123456789", title: "A Evoluída (Só que não)", desc: "Uma variante da primeira colocada para quem achou que adicionar mais três dígitos sequenciais tornaria o código impenetrável.", tip: "Sequências óbvias no teclado numérico são resolvidas por algoritmos em milissegundos." },
    { rank: 4, password: "qwerty", title: "A Linha de Montagem", desc: "Basta arrastar o dedo pela primeira fileira de letras do teclado padrão. Muito prática para o utilizador, mais prática ainda para invasores.", tip: "Evite padrões geométricos ou sequenciais diretos do seu teclado físico." },
    { rank: 5, password: "111111", title: "O Monodígito", desc: "Ideal para quem tem sérios problemas de memória ou preguiça extrema de tirar o dedo da mesma tecla.", tip: "A repetição de caracteres idênticos reduz a entropia da senha a quase zero." },
    { rank: 6, password: "iloveyou", title: "O Romântico Inseguro", desc: "O amor está no ar e a sua conta bancária está em risco. É uma das senhas baseadas em sentimentos mais comuns da história.", tip: "Sentimentos não barram robôs de força bruta. Guarde o amor para o status de relacionamento." },
    { rank: 7, password: "admin", title: "O Padrão Esquecido", desc: "Geralmente vem configurada de fábrica em routers e sistemas. O utilizador esquece de mudar e deixa a chave mestre exposta.", tip: "Altere SEMPRE os dados de fábrica de qualquer dispositivo assim que o ligar." },
    { rank: 8, password: "mudar123", title: "A Provisória Eterna", desc: "O suporte técnico gerou esta senha temporária e disse 'depois você muda'. Já se passaram 5 anos e ela continua igual.", tip: "Senhas provisórias devem durar no máximo 5 minutos." },
    { rank: 9, password: "gremio123", title: "O Adepto Fanático", desc: "Colocar o nome do seu clube de futebol favorito (ou do seu cão) adicionando '123' no final. Engenharia social pura.", tip: "Informações públicas sobre as suas preferências jamais devem compor credenciais." },
    { rank: 10, password: "jesus", title: "A Fé na Criptografia", desc: "Usar figuras religiosas esperando proteção divina para os seus dados digitais. Infelizmente, os firewalls não operam por milagres.", tip: "Proteja as suas contas com uma boa camada de criptografia e Autenticação de Dois Fatores (2FA)." }
];

// Inicialização do DOM
document.addEventListener("DOMContentLoaded", () => {
    renderRanking();
    initSimulator();
});

// Função para renderizar o Top 10 dinamicamente
function renderRanking() {
    const grid = document.getElementById("passwords-grid");
    grid.innerHTML = ""; // Limpa o grid

    absurdPasswords.forEach(item => {
        const card = document.createElement("div");
        card.className = "card password-card";
        card.innerHTML = `
            <div class="rank-badge">#${item.rank}</div>
            <div class="pwd-visual">${item.password}</div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="card-footer-tip">
                <i class="fa-solid fa-user-shield"></i> ${item.tip}
            </div>
        `;
        grid.appendChild(card);
    });
}

// Função e lógica do simulador de senhas
function initSimulator() {
    const input = document.getElementById("password-input");
    const clearBtn = document.getElementById("clear-btn");
    const resultBox = document.getElementById("result-box");
    
    const resBadge = document.getElementById("result-badge");
    const resTitle = document.getElementById("result-title");
    const resDesc = document.getElementById("result-desc");
    const resTip = document.getElementById("result-tip");

    // Monitorizar digitação
    input.addEventListener("input", (e) => {
        const val = e.target.value.trim();
        
        if (val.length > 0) {
            clearBtn.style.visibility = "visible";
            evaluatePassword(val);
        } else {
            clearBtn.style.visibility = "hidden";
            resultBox.classList.add("hidden");
        }
    });

    // Botão de limpar
    clearBtn.addEventListener("click", () => {
        input.value = "";
        clearBtn.style.visibility = "hidden";
        resultBox.classList.add("hidden");
        input.focus();
    });

    function evaluatePassword(pwd) {
        resultBox.className = "result-box"; // Limpa estados anteriores
        
        // Normalização para teste básico
        const lowerPwd = pwd.toLowerCase();

        // 1. Verificar se está exatamente no nosso TOP 10 absurdo
        const foundAbsurd = absurdPasswords.find(x => x.password.toLowerCase() === lowerPwd);
        
        if (foundAbsurd) {
            resultBox.classList.add("status-weak");
            resBadge.innerText = "Mito das senhas ruins";
            resTitle.innerText = `Encontrada no Top #${foundAbsurd.rank}!`;
            resDesc.innerText = `Sério?! Tu digitaste literalmente uma das piores senhas do planeta. Se um hacker piscar perto do teu computador, ele entra na tua conta.`;
            resTip.innerText = foundAbsurd.tip;
            return;
        }

        // 2. Outros testes comuns de absurdos ou fraquezas brutais
        if (pwd.length < 6) {
            resultBox.classList.add("status-weak");
            resBadge.innerText = "Alvo Fácil";
            resTitle.innerText = "Curta demais!";
            resDesc.innerText = "Uma senha com menos de 6 caracteres pode ser quebrada em menos de 2 segundos por qualquer telemóvel antigo.";
            resTip.innerText = "Tenta usar no mínimo 12 ou 14 caracteres. Tamanho importa muito mais do que complexidade isolada.";
            return;
        }

        // Testar sequências óbvias básicas adicionais
        if (/^[0-9]+$/.test(pwd)) {
            resultBox.classList.add("status-weak");
            resBadge.innerText = "Cérebro de Pudim";
            resTitle.innerText = "Apenas Números";
            resDesc.innerText = "A não ser que isto seja o PIN do teu cartão de multibanco, usar só números na web é um convite para seres invadido.";
            resTip.innerText = "Mistura letras maiúsculas, minúsculas e símbolos especiais como @, #, $, *.";
            return;
        }

        // 3. Caso passe nos testes básicos de "absurdo", verifica força moderada ou boa
        const hasUpper = /[A-Z]/.test(pwd);
        const hasLower = /[a-z]/.test(pwd);
        const hasNumbers = /[0-9]/.test(pwd);
        const hasNonalphas = /\W/.test(pwd);
        const typesCount = [hasUpper, hasLower, hasNumbers, hasNonalphas].filter(Boolean).length;

        if (pwd.length >= 12 && typesCount >= 3) {
            resultBox.classList.add("status-strong");
            resBadge.innerText = "Ciborgue da Segurança";
            resTitle.innerText = "Finalmente uma Senha Digna!";
            resDesc.innerText = "Excelente. Esta senha possui bom comprimento e boa mistura de caracteres. Os robôs vão chorar para tentar adivinhar esta.";
            resTip.innerText = "Continua assim! Só não te esqueças de usar uma senha diferente para cada serviço importante.";
        } else {
            resultBox.classList.add("status-medium");
            resBadge.innerText = "Humano Comum";
            resTitle.innerText = "Morna / Mediana";
            resDesc.innerText = "Não chega a ser um absurdo completo, mas ainda é previsível. Falta complexidade ou um tamanho mais robusto para desencorajar ataques modernos.";
            resTip.innerText = "Transforma essa senha numa frase (Passphrase). Exemplo: 'OmeuCaoGostaDePizza2026!'";
        }
    }
}
