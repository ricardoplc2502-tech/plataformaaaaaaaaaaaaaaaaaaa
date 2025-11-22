  
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    // Ajusta o canvas para diferentes tamanhos de tela
    function resizeCanvas() {
      const container = canvas.parentElement;
      const maxWidth = 800;
      const maxHeight = 400;
      const containerWidth = container.clientWidth - 30;
      
      if (containerWidth < maxWidth) {
        canvas.width = containerWidth;
        canvas.height = (containerWidth / maxWidth) * maxHeight;
      } else {
        canvas.width = maxWidth;
        canvas.height = maxHeight;
      }
      
      // Recalcula as posições baseado no novo tamanho
      scaleX = canvas.width / 800;
      scaleY = canvas.height / 400;
    }

    let scaleX = 1;
    let scaleY = 1;

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let currentLevel = 0;
    let score = 0;
    let coinsCollected = 0;

    const player = {
      x: 50,
      y: 310,
      width: 35,
      height: 48,
      dy: 0,
      jumping: false,
      speed: 6
    };

    const gravity = 0.8;
    const jumpPower = -14;
    const keys = {};

    const questions = [
      // Nível 1
      { q: "O que é orçamento pessoal?", opts: ["Um tipo de investimento", "Planejamento de receitas e despesas", "Uma conta bancária", "Um cartão de crédito"], ans: 1 },
      { q: "Qual a função da reserva de emergência?", opts: ["Comprar itens de luxo", "Cobrir imprevistos financeiros", "Investir em ações", "Pagar dívidas antigas"], ans: 1 },
      { q: "O que significa poupar dinheiro?", opts: ["Gastar tudo que ganho", "Guardar parte da renda", "Pedir emprestado", "Usar crédito rotativo"], ans: 1 },
      { q: "Por que controlar gastos é importante?", opts: ["Para gastar mais depois", "Para evitar dívidas", "Para impressionar outros", "Para ter mais cartões"], ans: 1 },
      { q: "O que são despesas fixas?", opts: ["Gastos eventuais", "Gastos mensais regulares", "Investimentos", "Dívidas de cartão"], ans: 1 },
      
      // Nível 2
      { q: "O que significa pagar o mínimo da fatura?", opts: ["Quitar toda a dívida", "Evitar juros completamente", "Adiar pagamento com juros", "Cancelar o cartão"], ans: 2 },
      { q: "Qual o principal risco do crédito rotativo?", opts: ["Ganhar cashback", "Reduzir impostos", "Acumular juros muito altos", "Aumentar o limite"], ans: 2 },
      { q: "O que é score de crédito?", opts: ["Pontos de jogos", "Nota de risco de crédito", "Saldo da conta", "Limite do cartão"], ans: 1 },
      { q: "Quando usar cartão de crédito?", opts: ["Para todas as compras", "Quando tem dinheiro para pagar", "Para tudo sempre", "Nunca usar"], ans: 1 },
      { q: "O que são juros compostos?", opts: ["Juros sobre juros", "Descontos progressivos", "Programa de pontos", "Cashback acumulado"], ans: 0 },
      
      // Nível 3
      { q: "Qual investimento é considerado mais seguro?", opts: ["Ações voláteis", "Tesouro Direto", "Criptomoedas", "Day trade"], ans: 1 },
      { q: "O que significa diversificar investimentos?", opts: ["Investir tudo em um ativo", "Aplicar em apenas poupança", "Distribuir em diferentes ativos", "Comprar só ações"], ans: 2 },
      { q: "O que é rentabilidade?", opts: ["Perda de dinheiro", "Retorno sobre investimento", "Taxa bancária", "Imposto de renda"], ans: 1 },
      { q: "O que é liquidez de um investimento?", opts: ["O risco envolvido", "Facilidade de virar dinheiro", "A rentabilidade", "O imposto cobrado"], ans: 1 },
      { q: "Por que investir a longo prazo?", opts: ["Para gastar logo", "Para usar juros compostos", "Para pagar dívidas", "Para ter cartões"], ans: 1 },
      
      // Nível 4
      { q: "O que são metas financeiras?", opts: ["Gastos por impulso", "Objetivos financeiros definidos", "Dívidas acumuladas", "Limites de cartão"], ans: 1 },
      { q: "Qual o tamanho ideal de reserva de emergência?", opts: ["1 semana de gastos", "3 a 6 meses de despesas", "1 dia de trabalho", "Não precisa ter"], ans: 1 },
      { q: "O que é educação financeira?", opts: ["Ganhar na loteria", "Aprender a gerir o dinheiro", "Pedir empréstimos", "Gastar sem limite"], ans: 1 },
      { q: "Como criar um plano financeiro?", opts: ["Gastar tudo que ganha", "Definir metas e orçamento", "Pedir sempre emprestado", "Ignorar as contas"], ans: 1 },
      { q: "O que é aposentadoria?", opts: ["Férias longas", "Renda após parar de trabalhar", "Empréstimo especial", "Investimento rápido"], ans: 1 },
      
      // Nível 5
      { q: "O que é inflação?", opts: ["Aumento geral de preços", "Programa de desconto", "Tipo de investimento", "Conta poupança"], ans: 0 },
      { q: "Como a inflação afeta investimentos?", opts: ["Não tem efeito", "Reduz poder de compra", "Aumenta ganhos sempre", "Elimina impostos"], ans: 1 },
      { q: "O que são ativos e passivos?", opts: ["São a mesma coisa", "Ativos geram renda, passivos despesas", "Tipos de cartão", "Formas de pagamento"], ans: 1 },
      { q: "O que é independência financeira?", opts: ["Ter muito dinheiro", "Renda passiva cobre despesas", "Ganhar na loteria", "Trabalhar para sempre"], ans: 1 },
      { q: "Por que planejar aposentadoria cedo?", opts: ["Não é importante", "Aproveitar juros compostos", "Para pagar menos impostos", "Para gastar mais agora"], ans: 1 }
    ];

    const levels = [
      {
        name: "Casa",
        emoji: "🏡",
        bg: ["#FFE5B4", "#FFDAB9"],
        ground: "#8B7355",
        platforms: [
          { x: 200, y: 280, w: 120, h: 20 },
          { x: 400, y: 240, w: 120, h: 20 },
          { x: 600, y: 280, w: 120, h: 20 }
        ],
        coins: [
          { x: 260, y: 250 },
          { x: 460, y: 210 },
          { x: 660, y: 250 },
          { x: 100, y: 300 },
          { x: 750, y: 300 }
        ]
      },
      {
        name: "Banco",
        emoji: "🏦",
        bg: ["#E6F3FF", "#CCE5FF"],
        ground: "#708090",
        platforms: [
          { x: 150, y: 260, w: 100, h: 20 },
          { x: 320, y: 210, w: 100, h: 20 },
          { x: 490, y: 160, w: 100, h: 20 },
          { x: 660, y: 210, w: 100, h: 20 }
        ],
        coins: [
          { x: 200, y: 230 },
          { x: 370, y: 180 },
          { x: 540, y: 130 },
          { x: 710, y: 180 },
          { x: 60, y: 300 }
        ]
      },
      {
        name: "Bolsa",
        emoji: "📈",
        bg: ["#E8F5E9", "#C8E6C9"],
        ground: "#2E7D32",
        platforms: [
          { x: 120, y: 270, w: 110, h: 20 },
          { x: 290, y: 220, w: 110, h: 20 },
          { x: 460, y: 170, w: 110, h: 20 },
          { x: 630, y: 220, w: 110, h: 20 }
        ],
        coins: [
          { x: 175, y: 240 },
          { x: 345, y: 190 },
          { x: 515, y: 140 },
          { x: 685, y: 190 },
          { x: 750, y: 300 }
        ]
      },
      {
        name: "Escritório",
        emoji: "🏢",
        bg: ["#FFF9E6", "#FFECB3"],
        ground: "#795548",
        platforms: [
          { x: 140, y: 250, w: 100, h: 20 },
          { x: 300, y: 200, w: 100, h: 20 },
          { x: 460, y: 150, w: 100, h: 20 },
          { x: 620, y: 200, w: 100, h: 20 }
        ],
        coins: [
          { x: 190, y: 220 },
          { x: 350, y: 170 },
          { x: 510, y: 120 },
          { x: 670, y: 170 },
          { x: 100, y: 300 }
        ]
      },
      {
        name: "Paraíso",
        emoji: "🏝️",
        bg: ["#E0F7FA", "#B2EBF2"],
        ground: "#FFD54F",
        platforms: [
          { x: 100, y: 270, w: 120, h: 20 },
          { x: 260, y: 220, w: 120, h: 20 },
          { x: 420, y: 170, w: 120, h: 20 },
          { x: 580, y: 120, w: 120, h: 20 }
        ],
        coins: [
          { x: 160, y: 240 },
          { x: 320, y: 190 },
          { x: 480, y: 140 },
          { x: 640, y: 90 },
          { x: 750, y: 300 }
        ]
      }
    ];

    let currentLevelData = levels[currentLevel];
    let platforms = currentLevelData.platforms.map(p => ({...p}));
    let coins = currentLevelData.coins.map((c, i) => ({x: c.x, y: c.y, collected: false, qIndex: currentLevel * 5 + i}));

    function drawBackground() {
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, currentLevelData.bg[0]);
      grad.addColorStop(1, currentLevelData.bg[1]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Nuvens decorativas
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.beginPath();
      ctx.arc(150, 50, 30, 0, Math.PI * 2);
      ctx.arc(180, 50, 35, 0, Math.PI * 2);
      ctx.arc(210, 50, 30, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(550, 70, 25, 0, Math.PI * 2);
      ctx.arc(575, 70, 30, 0, Math.PI * 2);
      ctx.arc(600, 70, 25, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawGround() {
      ctx.fillStyle = currentLevelData.ground;
      ctx.fillRect(0, 360, canvas.width, 40);
      
      // Textura
      ctx.strokeStyle = "rgba(0,0,0,0.1)";
      ctx.lineWidth = 2;
      for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 360);
        ctx.lineTo(i + 10, 400);
        ctx.stroke();
      }
    }

    function drawPlatforms() {
      platforms.forEach(p => {
        // Sombra
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        ctx.fillRect(p.x + 4, p.y + 4, p.w, p.h);
        
        // Plataforma
        const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        grad.addColorStop(0, "#8B4513");
        grad.addColorStop(1, "#654321");
        ctx.fillStyle = grad;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        
        // Detalhes
        ctx.strokeStyle = "#4A2511";
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
        
        for (let i = 20; i < p.w; i += 25) {
          ctx.beginPath();
          ctx.moveTo(p.x + i, p.y);
          ctx.lineTo(p.x + i, p.y + p.h);
          ctx.stroke();
        }
      });
    }

    function drawCoins() {
      coins.forEach(c => {
        if (!c.collected) {
          // Sombra
          ctx.fillStyle = "rgba(0,0,0,0.2)";
          ctx.beginPath();
          ctx.arc(c.x + 2, c.y + 2, 18, 0, Math.PI * 2);
          ctx.fill();
          
          // Moeda
          const grad = ctx.createRadialGradient(c.x - 5, c.y - 5, 5, c.x, c.y, 18);
          grad.addColorStop(0, "#FFD700");
          grad.addColorStop(0.7, "#FFA500");
          grad.addColorStop(1, "#FF8C00");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(c.x, c.y, 18, 0, Math.PI * 2);
          ctx.fill();
          
          // Borda
          ctx.strokeStyle = "#B8860B";
          ctx.lineWidth = 3;
          ctx.stroke();
          
          // Brilho
          ctx.fillStyle = "rgba(255,255,255,0.6)";
          ctx.beginPath();
          ctx.arc(c.x - 6, c.y - 6, 6, 0, Math.PI * 2);
          ctx.fill();
          
          // Símbolo
          ctx.fillStyle = "#8B4513";
          ctx.font = "bold 20px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("$", c.x, c.y + 1);
        }
      });
    }

    function drawPlayer() {
      const px = player.x;
      const py = player.y;
      const pw = player.width;
      const ph = player.height;
      
      // Sombra do personagem
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.beginPath();
      ctx.ellipse(px + pw/2, py + ph + 2, pw/2 + 2, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Pernas
      ctx.fillStyle = "#2C3E50";
      ctx.fillRect(px + 10, py + 32, 8, 16);
      ctx.fillRect(px + 20, py + 32, 8, 16);
      
      // Sapatos
      ctx.fillStyle = "#1A1A1A";
      ctx.fillRect(px + 8, py + 44, 11, 5);
      ctx.fillRect(px + 19, py + 44, 11, 5);
      
      // Corpo (camisa)
      const bodyGrad = ctx.createLinearGradient(px, py + 14, px, py + 32);
      bodyGrad.addColorStop(0, "#3498DB");
      bodyGrad.addColorStop(1, "#2874A6");
      ctx.fillStyle = bodyGrad;
      ctx.fillRect(px + 7, py + 14, 22, 20);
      
      // Gola
      ctx.fillStyle = "#2874A6";
      ctx.beginPath();
      ctx.moveTo(px + 14, py + 14);
      ctx.lineTo(px + 17, py + 18);
      ctx.lineTo(px + 21, py + 18);
      ctx.lineTo(px + 24, py + 14);
      ctx.fill();
      
      // Braços
      ctx.fillStyle = "#F4C7A0";
      ctx.fillRect(px + 3, py + 16, 5, 14);
      ctx.fillRect(px + 30, py + 16, 5, 14);
      
      // Mãos
      ctx.beginPath();
      ctx.arc(px + 5, py + 30, 3, 0, Math.PI * 2);
      ctx.arc(px + 33, py + 30, 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Pescoço
      ctx.fillStyle = "#F4C7A0";
      ctx.fillRect(px + 15, py + 10, 8, 5);
      
      // Cabeça
      const headGrad = ctx.createRadialGradient(px + 19, py + 4, 3, px + 19, py + 6, 13);
      headGrad.addColorStop(0, "#FFDCC4");
      headGrad.addColorStop(1, "#F4C7A0");
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(px + 19, py + 6, 13, 0, Math.PI * 2);
      ctx.fill();
      
      // Cabelo
      ctx.fillStyle = "#34495E";
      ctx.beginPath();
      ctx.arc(px + 19, py + 1, 13, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillRect(px + 6, py + 1, 26, 5);
      
      // Orelhas
      ctx.fillStyle = "#F4C7A0";
      ctx.beginPath();
      ctx.arc(px + 7, py + 8, 3, 0, Math.PI * 2);
      ctx.arc(px + 31, py + 8, 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Olhos (fundo branco)
      ctx.fillStyle = "white";
      ctx.fillRect(px + 12, py + 7, 5, 5);
      ctx.fillRect(px + 21, py + 7, 5, 5);
      
      // Pupilas
      ctx.fillStyle = "#2C3E50";
      ctx.fillRect(px + 14, py + 8, 3, 3);
      ctx.fillRect(px + 23, py + 8, 3, 3);
      
      // Brilho nos olhos
      ctx.fillStyle = "white";
      ctx.fillRect(px + 15, py + 8, 1, 2);
      ctx.fillRect(px + 24, py + 8, 1, 2);
      
      // Sobrancelhas
      ctx.strokeStyle = "#2C3E50";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px + 11, py + 5);
      ctx.lineTo(px + 17, py + 5);
      ctx.moveTo(px + 21, py + 5);
      ctx.lineTo(px + 27, py + 5);
      ctx.stroke();
      
      // Sorriso
      ctx.strokeStyle = "#C0392B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px + 19, py + 12, 5, 0.2, Math.PI - 0.2);
      ctx.stroke();
      
      // Contorno da cabeça
      ctx.strokeStyle = "rgba(0,0,0,0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(px + 19, py + 6, 13, 0, Math.PI * 2);
      ctx.stroke();
    }

    function updatePlayer() {
      if (keys["ArrowRight"]) player.x += player.speed;
      if (keys["ArrowLeft"]) player.x -= player.speed;

      player.y += player.dy;
      player.dy += gravity;

      // Limites
      if (player.x < 0) player.x = 0;
      if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;

      // Chão
      if (player.y + player.height >= 360) {
        player.y = 360 - player.height;
        player.dy = 0;
        player.jumping = false;
      }

      // Plataformas
      platforms.forEach(p => {
        if (player.x + player.width > p.x && 
            player.x < p.x + p.w &&
            player.y + player.height >= p.y &&
            player.y + player.height <= p.y + p.h + 15 &&
            player.dy >= 0) {
          player.y = p.y - player.height;
          player.dy = 0;
          player.jumping = false;
        }
      });

      // Moedas
      coins.forEach(c => {
        if (!c.collected) {
          const dx = (player.x + player.width / 2) - c.x;
          const dy = (player.y + player.height / 2) - c.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 30) {
            c.collected = true;
            showQuestion(c.qIndex);
          }
        }
      });
    }

    function showQuestion(qIndex) {
      const q = questions[qIndex];
      document.getElementById("questionBox").classList.remove("hidden");
      document.getElementById("questionText").textContent = q.q;
      const answersDiv = document.getElementById("answers");
      answersDiv.innerHTML = "";
      
      q.opts.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => {
          coinsCollected++; // Sempre conta a moeda coletada
          if (i === q.ans) {
            score += 10; // Acertou: ganha pontos
          } else {
            score = Math.max(0, score - 5); // Errou: perde pontos mas continua
          }
          updateUI();
          document.getElementById("questionBox").classList.add("hidden");
          checkLevelComplete();
        };
        answersDiv.appendChild(btn);
      });
    }

    function checkLevelComplete() {
      if (coinsCollected === 5) {
        document.getElementById("levelComplete").classList.remove("hidden");
        document.getElementById("levelMessage").textContent = 
          `Você completou o nível ${currentLevelData.emoji} ${currentLevelData.name}! Pontuação: ${score}`;
      }
    }

    document.getElementById("nextLevelBtn").onclick = () => {
      currentLevel++;
      if (currentLevel >= 5) {
        document.getElementById("levelComplete").classList.add("hidden");
        document.getElementById("endScreen").classList.remove("hidden");
        let msg = `Você completou todos os níveis com ${score} pontos de 250 possíveis!\n\n`;
        if (score >= 220) msg += "🏆 EXCELENTE! Você é um mestre em finanças!";
        else if (score >= 180) msg += "⭐ MUITO BOM! Você domina educação financeira!";
        else if (score >= 140) msg += "👍 BOM! Continue aprendendo!";
        else msg += "💪 Tente novamente para melhorar!";
        document.getElementById("finalMessage").textContent = msg;
      } else {
        currentLevelData = levels[currentLevel];
        platforms = currentLevelData.platforms.map(p => ({...p}));
        coins = currentLevelData.coins.map((c, i) => ({x: c.x, y: c.y, collected: false, qIndex: currentLevel * 5 + i}));
        player.x = 50;
        player.y = 310;
        player.dy = 0;
        coinsCollected = 0;
        updateUI();
        document.getElementById("levelComplete").classList.add("hidden");
      }
    };

    function updateUI() {
      document.getElementById("scoreDisplay").textContent = `Pontuação: ${score}`;
      document.getElementById("levelDisplay").textContent = 
        `Nível: ${currentLevel + 1} - ${currentLevelData.emoji} ${currentLevelData.name}`;
      document.getElementById("coinsDisplay").textContent = `Moedas: ${coinsCollected}/5`;
    }

    function gameLoop() {
      drawBackground();
      drawGround();
      drawPlatforms();
      drawCoins();
      updatePlayer();
      drawPlayer();
      requestAnimationFrame(gameLoop);
    }

    document.addEventListener("keydown", e => {
      keys[e.key] = true;
      if (e.key === "ArrowUp" && !player.jumping) {
        player.dy = jumpPower;
        player.jumping = true;
      }
    });

    document.addEventListener("keyup", e => {
      keys[e.key] = false;
    });

    // Controles mobile
    const btnLeft = document.getElementById('btnLeft');
    const btnRight = document.getElementById('btnRight');
    const btnJump = document.getElementById('btnJump');

    btnLeft.addEventListener('touchstart', (e) => {
      e.preventDefault();
      keys['ArrowLeft'] = true;
    });
    btnLeft.addEventListener('touchend', (e) => {
      e.preventDefault();
      keys['ArrowLeft'] = false;
    });

    btnRight.addEventListener('touchstart', (e) => {
      e.preventDefault();
      keys['ArrowRight'] = true;
    });
    btnRight.addEventListener('touchend', (e) => {
      e.preventDefault();
      keys['ArrowRight'] = false;
    });

    btnJump.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (!player.jumping) {
        player.dy = jumpPower;
        player.jumping = true;
      }
    });

    // Suporte para mouse nos botões mobile também
    btnLeft.addEventListener('mousedown', () => keys['ArrowLeft'] = true);
    btnLeft.addEventListener('mouseup', () => keys['ArrowLeft'] = false);
    btnRight.addEventListener('mousedown', () => keys['ArrowRight'] = true);
    btnRight.addEventListener('mouseup', () => keys['ArrowRight'] = false);
    btnJump.addEventListener('mousedown', () => {
      if (!player.jumping) {
        player.dy = jumpPower;
        player.jumping = true;
      }
    });

    updateUI();
    gameLoop();