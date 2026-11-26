let idjs=1
let listajs=[]
let edita2=null
const enviar = document.getElementById("formulario");
const alerta=document.getElementById("alerta_html")
const listahtml=document.getElementById("lista_html")
const entrada_editar=document.getElementById("input_entrada")
const editar=document.getElementById("editar")
const adicionar=document.getElementById('adicionar')
const excluir=document.getElementById('excluir')
const pesquisar=document.getElementById('pesquisar')
const lista_pesquisa=document.getElementById('listar')
const ordenar=document.getElementById('ordenar')
const total=document.getElementById('total_produtos_cadastrado')


enviar.addEventListener('submit',function(event){
       limparalerta()
    event.preventDefault() 
    const nome=document.getElementById('nome').value
    const preco=document.getElementById('preco').value
    const quantidade=document.getElementById('quantidade').value

    let quantidade_convertida=parseInt(quantidade)
     let preco_convertido=parseFloat(preco)
   if(!validacao(nome,preco,quantidade)){
    return
   }
 

if(edita2!==null){
  const encontrar=listajs.find(produto=>produto.id===edita2)

    encontrar.nome=nome
    encontrar.preco=preco_convertido
    encontrar.quantidade=quantidade_convertida
    listarprodutos()
    limpar()
    edita2=null
    adicionar.innerText='adicionar'
    return
}
    const objet={
        id:idjs,
        nome:nome,
        quantidade:quantidade_convertida,
        preco:preco_convertido

    }
    listajs.push(objet)
    idjs++

limpar()
    listarprodutos()
   
})

function listarprodutos(){
  limparalerta()
    listahtml.innerHTML=''
    listajs.forEach(function(produto){
        const li=document.createElement('li')
        const valorconvertido=produto.preco.toLocaleString('pt-BR',{style:'currency', currency:'BRL'})
        li.innerHTML=`<br>nome do produto: ${produto.nome}<br>
        preço do produto: ${valorconvertido}<br>
        quantidade do produto: ${produto.quantidade}
        `
        listahtml.appendChild(li) 
      
    })  
    incrementarTotal()
}

editar.addEventListener('click',function(){
limparalerta()
  if(entrada_editar.value===''){
    alerta.innerText='Digite o nome do produto para editar'
    return
  }  
    const nomeparaeditar=entrada_editar.value
if(listajs.length===0){
    alerta.innerText='Não há produtos cadastrados'
    return
}
if(!listajs.some(produto=>produto.nome===nomeparaeditar)){
    alerta.innerText='Produto não encontrado'
    return
}

const produtoencontrado=listajs.find(produto=>produto.nome===nomeparaeditar)
document.getElementById('nome').value =produtoencontrado.nome
document.getElementById('preco').value=produtoencontrado.preco
document.getElementById('quantidade').value=produtoencontrado.quantidade

 adicionar.innerText='salvar'
 edita2=produtoencontrado.id

})


function validacao(nome,preco,quantidade){
    
    if(nome===''||preco==='' || quantidade===''){
       
       alerta.innerText='todos os campos devem ser preenchidos'
        return false
    }

    if(parseFloat(preco)<=0||parseInt(quantidade)<=0){
        alerta.innerText='O preço e quantidade devem ser maiores do que 0 '
        return false
    }
   
    return true
}


function limpar(){
    document.getElementById('nome').value=''
    document.getElementById('preco').value=''
    document.getElementById('quantidade').value=''
  
}
function limparalerta(){
    alerta.innerText=''
}

excluir.addEventListener('click',function(){
limparalerta()
   const nomeparaexcluir=entrada_editar.value
    if(nomeparaexcluir===''){
        alerta.innerText='Digite o nome do produto para excluir'
        return
    }
    const produtoencontrado=listajs.find(produto=>produto.nome===nomeparaexcluir)

    if(!produtoencontrado){
        alerta.innerText='Produto não encontrado'
        return
    }
    listajs=listajs.filter(produto=>produto.id!==produtoencontrado.id)
    if(edita2===produtoencontrado.id){
        edita2=null
        adicionar.innerText='adicionar'
        limpar()
    }
    listarprodutos()
})

lista_pesquisa.addEventListener('click',function(){
    limparalerta()
    listarprodutos()
})

pesquisar.addEventListener('click',function(){
  limparalerta()
    const termo=entrada_editar.value.toLowerCase()
    if(termo===''){
        listarprodutos()
        return
    }
    const produtosfiltrados=listajs.filter(produto=>produto.nome.toLowerCase().includes(termo))
    if(produtosfiltrados.length===0){
        alerta.innerText='Nenhum produto encontrado'
        return
    }
    listahtml.innerHTML=''
    produtosfiltrados.forEach(function(produto){
        const li=document.createElement('li')
        const valorconvertido=produto.preco.toLocaleString('pt-BR',{style:'currency', currency:'BRL'})
        li.innerHTML=`<br>nome do produto: ${produto.nome}<br>
        preço do produto: ${valorconvertido}<br>
        quantidade do produto: ${produto.quantidade}
        `
        listahtml.appendChild(li)
    })
})

ordenar.addEventListener('click',function(){
    limparalerta()
    listajs.sort((a,b)=>a.preco-b.preco)
    listarprodutos()
})
function incrementarTotal(){
     limparalerta()
    total.innerText=`Total de produtos cadastrados: ${listajs.length}`
}