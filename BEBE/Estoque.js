export default class Estoque{
    idPg
    nome 
    quantidade
    atualizar
    swt

      constructor(){
        this.idPg = null
        this.nome = null
        this.quantidade  = null
        this.atualizar = null
      }

      get quantidade(){
        return this.quantidade
      }
      set quantidade(atualizar,swt){
          if(swt === true){
               this.quantidade = this.quantidade + atualizar
               alert(this.quantidade)
          }else{
            this.quantidade = this.quantidade - atualizar
            alert(this.quantidade)
          }
      }
}