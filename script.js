 let cadastrados = [];
function cadastrar(){
    
   let idade = document.getElementById("idade").value.trim();
    let idadeNum = parseInt(idade);
   let Nome = document.getElementById("Nome").value.trim();
    let msg = document.getElementById('mensagem');
  if(Nome == ""){
     msg.textContent = 'Preencha o cambo Nome!';
      msg.style.display = 'block';

    setTimeout(() => {
      msg.style.display = 'none';
    }, 3000);
     return;
  } 
  
  if(idade == ""){
       msg.textContent = 'Preencha o cambo Idade!';
      msg.style.display = 'block';

    setTimeout(() => {
      msg.style.display = 'none';
    }, 3000);
     return;
    }
   
  
  if(!isNaN(idadeNum)){
     if(idadeNum <18){
         msg.textContent = 'Proibido menor de idade fazer cadastro!';
       msg.style.display = 'block';

      setTimeout(() => {
      msg.style.display = 'none';
      }, 3000);
      return;
     }
     
     
  }
  else{
    msg.textContent = 'So e permitido numeros';
      msg.style.display = 'block';
        setTimeout(() => {
      msg.style.display = 'none';
    }, 3000);
    return;
  }
 
    msg.textContent = 'Cadastro realizado com sucesso!';
      msg.style.display = 'block';
        setTimeout(() => {
      msg.style.display = 'none';
    }, 3000);

    cadastrados.push({
    nomes: Nome,
    idades: idadeNum
  });
  
  
}
 function ListaCadastros(){
   const resultado = document.getElementById("lista");

    for(let i = 0; i < cadastrados.length; i++){
    
       let p = document.createElement("p");

        
        p.textContent = `Nome: ${cadastrados[i].nomes} | Idade: ${cadastrados[i].idades}`;
          resultado.appendChild(p);

    }
  }
 function ativarNeon() {
    const caixa = document.getElementById("ConteinerCadastro");
    caixa.classList.add("neon-ativo");

    setTimeout(() => {
      caixa.classList.remove("neon-ativo");
    }, 3000); 
  }
  function ativarNeon2() {
    const caixa = document.getElementById("ConteinerCadastrados");
    caixa.classList.add("neon-ativo");

    setTimeout(() => {
      caixa.classList.remove("neon-ativo");
    }, 3000); 
  }
 
 

