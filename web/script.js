const usuarios = [
    { senha: "123456", perfil: "admin" },
    { senha: "654321", perfil: "user" }
  ];
  
  
  const equipamentos = [
    {
      id: 1,
      nome: "Equipamento de automação industrial",
      descricao: "Lorem ipsum dolor sit amet, consectetur...",
      imagem: "assets/maq1.png",
      ativo: true
    },
    {
      id: 2,
      nome: "Mixer professional Plus",
      descricao: "Lorem ipsum dolor sit amet, consectetur...",
      imagem: "assets/maq2.png",
      ativo: true
    },
    {
      id: 3,
      nome: "Equipamento padaria industrial",
      descricao: "Lorem ipsum dolor sit amet, consectetur...",
      imagem: "assets/maq3.png",
      ativo: false
    }
  ];
  
  let senhaDigitada = "";
  
  
  if (document.body.classList.contains("login-body")) {
    const passwordDisplay = document.getElementById("password-display");
    const errorMsg = document.getElementById("error-msg");
    const enterBtn = document.getElementById("enter");
  
    
    document.querySelectorAll(".key").forEach(btn => {
      btn.addEventListener("click", () => {
        if (senhaDigitada.length < 6) {
          senhaDigitada += btn.textContent;
          passwordDisplay.textContent = "*".repeat(senhaDigitada.length);
        }
        if (senhaDigitada.length === 6) enterBtn.disabled = false;
      });
    });
  
 
    document.getElementById("clear").addEventListener("click", () => {
      senhaDigitada = "";
      passwordDisplay.textContent = "";
      enterBtn.disabled = true;
      errorMsg.textContent = "";
    });
  
    
    enterBtn.addEventListener("click", () => {
      const user = usuarios.find(u => u.senha === senhaDigitada);
  
      if (!user) {
        errorMsg.textContent = "ERRO: Senha incorreta.";
        senhaDigitada = "";
        passwordDisplay.textContent = "";
        enterBtn.disabled = true;
      } else {
        localStorage.setItem("perfil", user.perfil);
        window.location.href = "equipamentos.html";
      }
    });
  }
  
  
  if (document.getElementById("equip-list")) {
    const perfil = localStorage.getItem("perfil");
    const equipList = document.getElementById("equip-list");
    const novoEquip = document.getElementById("novo-equipamento");
  
    if (perfil === "admin") novoEquip.classList.remove("hidden");
  
    equipamentos
      .filter(e => e.ativo)
      .forEach(equip => {
        const card = document.createElement("div");
        card.className = "equip-card";
  
        card.innerHTML = `
          <img src="${equip.imagem}" alt="${equip.nome}">
          <div class="equip-info">
            <h3>${equip.nome}</h3>
            <p>${equip.descricao}</p>
            <div class="equip-actions">
              <button onclick="alert('Abrir comentários de ${equip.nome}')">💬 Comentários</button>
              ${
                perfil === "admin"
                  ? `<button onclick="excluirEquip(${equip.id})">🗑 Excluir</button>`
                  : ""
              }
            </div>
          </div>
        `;
        equipList.appendChild(card);
      });
  }
  

  function excluirEquip(id) {
    if (
      confirm(
        "Atenção! Tem certeza que deseja excluir o equipamento? Essa ação não poderá ser desfeita."
      )
    ) {
      alert("Equipamento excluído com sucesso!");
      location.reload();
    }
  }
  
 
  const logout = document.getElementById("logout");
  if (logout) {
    logout.addEventListener("click", () => {
      localStorage.clear();
      window.location.href = "index.html";
    });
  }
   // --- Comentários ---
function abrirComentarios(id) {
  const modal = document.getElementById("comentarios-modal");
  const titulo = document.getElementById("titulo-comentarios");
  const lista = document.getElementById("comentarios-list");
  const salvarBtn = document.getElementById("salvar-comentario");
  const textarea = document.getElementById("novo-comentario");

  const equipamento = equipamentos.find(e => e.id === id);

  // título do modal
  titulo.textContent = "Comentários de " + equipamento.nome;

  // renderiza comentários salvos apenas desse equipamento
  lista.innerHTML = equipamento.comentarios.length > 0
    ? equipamento.comentarios.map(c => `<p>• ${c}</p>`).join("")
    : "<p>Sem comentários ainda.</p>";

  // limpa textarea
  textarea.value = "";

  modal.classList.remove("hidden");

  // salvar novo comentário
  salvarBtn.onclick = () => {
    const novo = textarea.value.trim();
    if (novo) {
      equipamento.comentarios.push(novo);
      localStorage.setItem("equipamentos", JSON.stringify(equipamentos));
      abrirComentarios(id); // recarrega modal atualizado
    }
  };

  // fechar modal
  document.getElementById("fechar-modal").onclick = () => {
    modal.classList.add("hidden");
  };
}

