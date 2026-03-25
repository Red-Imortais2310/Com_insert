(function () {
  const copyButtons = document.querySelectorAll(".copy-btn");
  const video = document.getElementById("codeVideo");
  const canvas = document.getElementById("codeCanvas");
  const videoTitulo = document.getElementById("videoTitulo");
  const videoDesc = document.getElementById("videoDesc");
  const labCode = document.getElementById("labCode");
  const insertButtons = document.querySelectorAll(".insert-item");

  const INSERTS = {
    colunas: {
      title: "1) Inserir Valores Especificando Colunas",
      desc: "Forma mais recomendada e segura, pois você define explicitamente quais colunas receberão os valores.",
      sql: [
        "INSERT INTO Produtos (ID, Nome, Preco, Estoque)",
        "VALUES (1, 'Notebook', 2500.00, 10);",
      ].join("\n"),
    },
    todas: {
      title: "2) Inserir Valores em Todas as Colunas (Ordem Dependente)",
      desc: "Você não especifica colunas, então precisa fornecer valores para todas as colunas na ordem em que foram definidas.",
      sql: [
        "INSERT INTO Produtos",
        "VALUES (2, 'Mouse', 50.00, 50);",
      ].join("\n"),
    },
    select: {
      title: "3) Inserir Dados a Partir de uma Consulta SELECT",
      desc: "Permite copiar dados de uma tabela para outra com base em critérios (migração, backup, preenchimento).",
      sql: [
        "INSERT INTO Produtos (ID, Nome, Preco, Estoque)",
        "SELECT ID, Nome, Preco, Estoque",
        "FROM ProdutosAntigos",
        "WHERE Estoque < 5;",
      ].join("\n"),
    },
    multiplas: {
      title: "4) Inserir Múltiplas Linhas em uma Única Declaração",
      desc: "Você insere vários registros listando múltiplos conjuntos de valores separados por vírgula.",
      sql: [
        "INSERT INTO Produtos (ID, Nome, Preco, Estoque)",
        "VALUES",
        "(3, 'Teclado', 150.00, 20),",
        "(4, 'Monitor', 800.00, 5),",
        "(5, 'Webcam', 120.00, 15);",
      ].join("\n"),
    },
    set: {
      title: "5) Inserir Usando a Cláusula SET (comum em MySQL)",
      desc: "Em alguns SGBDs (como MySQL), é possível atribuir valores usando SET, semelhante a uma atualização.",
      sql: [
        "INSERT INTO Produtos",
        "SET ID = 6, Nome = 'Fone de Ouvido', Preco = 90.00, Estoque = 30;",
      ].join("\n"),
    },
  };

  function getTextFromTarget(targetId) {
    const el = document.getElementById(targetId);
    return el ? (el.textContent || "") : "";
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    // Fallback (quando clipboard API não funciona)
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function setButtonState(btn, ok) {
    const original = btn.textContent;
    btn.textContent = ok ? "Copiado!" : "Erro";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 900);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const text = targetId ? getTextFromTarget(targetId) : "";
      if (!text) {
        setButtonState(btn, false);
        return;
      }

      try {
        await copyText(text);
        setButtonState(btn, true);
      } catch {
        setButtonState(btn, false);
      }
    });
  });

  function isMediaRecorderSupported() {
    return typeof MediaRecorder !== "undefined" && canvas && canvas.captureStream;
  }

  function pickMimeType() {
    if (typeof MediaRecorder === "undefined") return "";
    const candidates = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
    ];
    for (const t of candidates) {
      if (MediaRecorder.isTypeSupported(t)) return t;
    }
    return "";
  }

  function drawFrame(ctx, typedText, title) {
    const w = canvas.width;
    const h = canvas.height;

    // Fundo
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#0b1220");
    grad.addColorStop(0.55, "#121b2f");
    grad.addColorStop(1, "#0b1220");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Cartão
    const pad = 28;
    const cardX = pad;
    const cardY = pad;
    const cardW = w - pad * 2;
    const cardH = h - pad * 2;

    ctx.fillStyle = "rgba(255,255,255,0.06)";
    roundRect(ctx, cardX, cardY, cardW, cardH, 18);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    roundRect(ctx, cardX, cardY, cardW, cardH, 18);
    ctx.stroke();

    // Título
    ctx.fillStyle = "rgba(231,238,252,0.98)";
    ctx.font = "700 22px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial";
    ctx.fillText(title, cardX + 18, cardY + 36);

    // Área do código
    const codeX = cardX + 18;
    const codeY = cardY + 60;
    const codeW = cardW - 36;
    const codeH = cardH - 78;

    ctx.fillStyle = "rgba(0,0,0,0.35)";
    roundRect(ctx, codeX, codeY, codeW, codeH, 14);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 1;
    roundRect(ctx, codeX, codeY, codeW, codeH, 14);
    ctx.stroke();

    // Texto do código (quebra simples por linha)
    ctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace";
    ctx.fillStyle = "rgba(231,238,252,0.96)";

    const lines = typedText.split("\n");
    const lineHeight = 26;
    let y = codeY + 34;
    for (const line of lines) {
      ctx.fillText(line, codeX + 16, y);
      y += lineHeight;
      if (y > codeY + codeH - 18) break;
    }

    // Cursor piscando
    const showCursor = Math.floor(Date.now() / 350) % 2 === 0;
    if (showCursor) {
      const lastLine = lines[lines.length - 1] ?? "";
      const measure = ctx.measureText(lastLine);
      const cursorX = Math.min(codeX + 16 + measure.width + 2, codeX + codeW - 18);
      const cursorY = Math.min(codeY + 34 + (lines.length - 1) * lineHeight, codeY + codeH - 22);
      ctx.fillStyle = "rgba(66,211,146,0.95)";
      ctx.fillRect(cursorX, cursorY - 18, 10, 20);
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  async function generateAndPlayVideo({ title, sql }) {
    if (!video || !canvas) return;

    // Se não tiver suporte, cai no “plano B”: só mostra o código (sem vídeo)
    if (!isMediaRecorderSupported()) {
      video.removeAttribute("src");
      video.load();
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stream = canvas.captureStream(30);
    const mimeType = pickMimeType();
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);

    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const code = sql;
    let i = 0;
    const total = code.length;

    // velocidade: caracteres por frame (ajuste para ficar “bonito”)
    const charsPerTick = Math.max(1, Math.floor(total / 220));
    const tickMs = 33; // ~30fps

    const stopPromise = new Promise((resolve) => {
      recorder.onstop = () => resolve();
    });

    recorder.start(100);

    const timer = setInterval(() => {
      i = Math.min(total, i + charsPerTick);
      const typed = code.slice(0, i);
      drawFrame(ctx, typed, title);

      if (i >= total) {
        clearInterval(timer);
        // Segura um pouco no final
        setTimeout(() => {
          try { recorder.stop(); } catch {}
        }, 550);
      }
    }, tickMs);

    await stopPromise;

    const blob = new Blob(chunks, { type: chunks[0]?.type || "video/webm" });
    const url = URL.createObjectURL(blob);

    // libera URL anterior, se houver
    const old = video.getAttribute("src");
    if (old) URL.revokeObjectURL(old);

    video.src = url;
    video.currentTime = 0;
    try {
      await video.play();
    } catch {
      // ok: o usuário ainda pode dar play manualmente
    }
  }

  async function setActiveInsert(kind) {
    const data = INSERTS[kind];
    if (!data) return;

    if (videoTitulo) videoTitulo.textContent = data.title;
    if (videoDesc) videoDesc.textContent = data.desc;
    if (labCode) labCode.textContent = data.sql;

    insertButtons.forEach((b) => {
      const isActive = b.getAttribute("data-insert-kind") === kind;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    await generateAndPlayVideo({ title: data.title, sql: data.sql });
  }

  insertButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const kind = btn.getAttribute("data-insert-kind");
      if (!kind) return;
      await setActiveInsert(kind);
    });
  });

  // Scroll suave no sumário
  document.querySelectorAll(".toc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-target");
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Inicializa com a primeira opção
  setActiveInsert("colunas");
})();
