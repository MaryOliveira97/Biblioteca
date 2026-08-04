 let livros = [];


function adicionarLivros(){
    

    let nomeLivro =
    document.getElementById("nomeLivro").value;


    if(nomeLivro == ""){
    alert("Digite o nome de um livro");
    
    return;

    }


     livros.push(nomeLivro);
     atualizarLista();

     document.getElementById("nomeLivro") = "";
}

function removerLivros(){


    let nomeRemover =
    document.getElementById("nomeRemover").value;

    let posicao = livros.indexOf(nomeRemover);
   
    if (posicao == -1){

        alert("Livro nao encontrado");
        return;
    }

    livros.splice (posicao,1);

    atualizarLista();

    document.getElementById("nomeRemover").value = "";

    }


    function atualizarLista(){



    document.getElementById("listaLivros").innerHTML = "";

    livros.forEach(function(livro) {
        document.getElementById("listaLivros").innerHTML += "<div class='livro'>📖" + livro + "</div>";
    });


}

