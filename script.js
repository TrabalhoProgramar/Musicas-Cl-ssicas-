let fonteAtual = 18;
let contrasteAtivado = false;

function aumentarFonte() {
  if (fonteAtual < 30) {
    fonteAtual += 2;
    document.documentElement.style.setProperty('--fonte-base', fonteAtual + 'px');
  }
}

function diminuirFonte() {
  if (fonteAtual > 12) {
    fonteAtual -= 2;
    document.documentElement.style.setProperty('--fonte-base', fonteAtual + 'px');
  }
}

function alternarContraste() {
  contrasteAtivado = !contrasteAtivado;
  if (contrasteAtivado) {
    document.body.classList.add('modo-contraste');
  } else {
    document.body.classList.remove('modo-contraste');
  }
}

function atualizarLista(id, itens) {
  const ul = document.getElementById(id);
  ul.innerHTML = "";
  itens.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

function trocarIdioma(idioma) {
  const textos = {
    pt: {
      titulo: "Clássicos da Música",
      descricao: "Explore o mundo da música clássica com acessibilidade",
      navInicio: "Início",
      navCompositores: "Compositores",
      navObras: "Obras Famosas",
      navCuriosidades: "Curiosidades",
      bemVindo: "Bem-vindo!",
      textoIntro: "A música clássica é uma forma de arte atemporal que atravessa séculos. Neste site, você poderá conhecer grandes compositores como Beethoven, Mozart e Bach, além de ouvir suas principais obras.",
      tituloCompositores: "Compositores Famosos",
      tituloObras: "Obras Clássicas",
      tituloCuriosidadesGerais: "Curiosidades sobre Música Clássica",
      listaCuriosidadesGerais: [
        "A música clássica começou por volta do século XI.",
        "As sinfonias eram apresentações para grandes cortes e nobres.",
        "O piano foi inventado na Itália no século XVIII.",
        "A música clássica influencia muitos gêneros modernos."
      ],
      obra1: "Sinfonia nº 5 - Beethoven",
      obra2: "Eine kleine Nachtmusik - Mozart",
      obra3: "Tocata e Fuga em Ré Menor - Bach",
      bioBeethoven: "Beethoven foi um compositor e pianista alemão, considerado um dos maiores gênios da música clássica. Suas obras marcaram a transição do período clássico para o romântico.",
      curiosBeethovenTitulo: "Curiosidades:",
      curiosBeethoven: ["Começou a perder a audição aos 26 anos.", "Compôs sua Nona Sinfonia completamente surdo.", "Gostava de caminhar na natureza para se inspirar."],
      bioMozart: "Mozart foi um compositor austríaco do período clássico, prodígio musical que começou a compor aos 5 anos de idade e criou mais de 600 obras ao longo de sua vida.",
      curiosMozartTitulo: "Curiosidades:",
      curiosMozart: ["Compôs sua primeira sinfonia aos 8 anos.", "Viajava pela Europa ainda criança para se apresentar.", "Era conhecido por seu senso de humor peculiar."],
      bioBach: "Bach foi um compositor e músico alemão do período barroco, mestre do contraponto e da fuga, deixando um legado imensurável na música ocidental.",
      curiosBachTitulo: "Curiosidades:",
      curiosBach: ["Teve 20 filhos, muitos deles músicos.", "Chegou a andar 400 km a pé para aprender com outro músico.", "Compunha música para a igreja toda semana."]
    }
  };

  const t = textos[idioma];

  document.getElementById('titulo').textContent = t.titulo;
  document.getElementById('descricao').textContent = t.descricao;
  document.getElementById('navInicio').textContent = t.navInicio;
  document.getElementById('navCompositores').textContent = t.navCompositores;
  document.getElementById('navObras').textContent = t.navObras;
  document.getElementById('navCuriosidades').textContent = t.navCuriosidades;
  document.getElementById('bemVindo').textContent = t.bemVindo;
  document.getElementById('textoIntro').textContent = t.textoIntro;
  document.getElementById('tituloCompositores').textContent = t.tituloCompositores;
  document.getElementById('tituloObras').textContent = t.tituloObras;
  document.getElementById('tituloCuriosidadesGerais').textContent = t.tituloCuriosidadesGerais;

  atualizarLista('listaCuriosidadesGerais', t.listaCuriosidadesGerais);
  document.getElementById('bioBeethoven').textContent = t.bioBeethoven;
  document.getElementById('curiosBeethovenTitulo').textContent = t.curiosBeethovenTitulo;
  atualizarLista('curiosBeethoven', t.curiosBeethoven);
  document.getElementById('bioMozart').textContent = t.bioMozart;
  document.getElementById('curiosMozartTitulo').textContent = t.curiosMozartTitulo;
  atualizarLista('curiosMozart', t.curiosMozart);
  document.getElementById('bioBach').textContent = t.bioBach;
  document.getElementById('curiosBachTitulo').textContent = t.curiosBachTitulo;
  atualizarLista('curiosBach', t.curiosBach);
  document.getElementById('obra1').textContent = t.obra1;
  document.getElementById('obra2').textContent = t.obra2;
  document.getElementById('obra3').textContent = t.obra3;
}

trocarIdioma("pt"); // inicia com português
