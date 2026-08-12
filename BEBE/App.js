import  Estoque from './Estoque.js'
const est = new Estoque()

//valor id produto
const idProduto = document.querySelector("#idProduto")
// valor nome produto
const NomeProduto = document.querySelector("#nomeProduto")
// valor quantidade estoque
const QuantEstoque = document.querySelector("#QuantidadeProduto")
// valor nova quantidade 
const Nquantidade = document.querySelector("#atualizar")

//botoes valor
const bts_retirar = document.querySelector("#btn_retirar")
const bts_add = document.querySelector("#btn_atualizar")
const bts_cad = document.querySelector("#btn_cad")

// armazenando valores nas variaveis no Estoque.js

bts_cad.addEventListener('click',()=>{
     let ID = idProduto.value;
     est.idPg = ID;

      let nom = NomeProduto.value;
      est.nome = nom;

       let qe = QuantEstoque.value;
       est.quantidade = qe;

})


bts_retirar.addEventListener('click',()=>{
    let nq = Number(Nquantidade.value);
        est.atualizar = nq,false;
      
})

bts_add.addEventListener('click',()=>{
      let nq = Number(Nquantidade.value);
        est.atualizar = nq,true;

})
 
