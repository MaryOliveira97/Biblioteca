
let livros = [];


function carregarLivros() {
    let salvos = localStorage.getItem("biblioteca_livros");
    if (salvos) {
        livros = JSON.parse(salvos);
    }
    atualizarLista();
}


function salvarLivros() {
    localStorage.setItem("biblioteca_livros", JSON.stringify(livros));
}

function adicionarLivros() {
    let nomeLivro = document.getElementById("nomeLivro").value.trim();

    if (nomeLivro == "") {
        alert("Digite o nome de um livro");
        return;
    }

    livros.push(nomeLivro);
    salvarLivros();
    atualizarLista();

    
    document.getElementById("nomeLivro").value = "";
}

function removerLivros() {
    let nomeRemover = document.getElementById("nomeRemover").value.trim();
    let posicao = livros.indexOf(nomeRemover);

    if (posicao == -1) {
        alert("Livro nao encontrado");
        return;
    }

    livros.splice(posicao, 1);
    salvarLivros();
    atualizarLista();

    document.getElementById("nomeRemover").value = "";
}

function atualizarLista() {
    document.getElementById("listaLivros").innerHTML = "";

    livros.forEach(function(livro) {
        document.getElementById("listaLivros").innerHTML += "<div class='livro'>📖" + livro + "</div>";
    });

    
    document.getElementById("listaLivros").innerHTML += "<p>Você tem " + livros.length + " livro(s) na sua biblioteca 📖</p>";
}


carregarLivros();
