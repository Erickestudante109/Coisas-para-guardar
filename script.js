var setor = document.getElementById('setor/depto')
if (setor == "Lojas"){
    var NumeroLoja =  document.getElementById("NumeroLoja")

    NumeroLoja.style.visibility =  "visible";
}


function coletaDados(){
    var motivo = document.getElementById("motivo").value
    var titulo = document.getElementById("titulo").value
    var descricao = document.getElementById("descricao").value

    console.log(motivo)
    console.log(titulo)
    console.log(descricao)
}




// PARA FAZER A SELEÇÃO DE DEPTO E NOME DO AGRESSOR, NÃO ALTERAR

var controle = document.getElementById('setor/depto').value; // Puxa o valor da seleção do formulário para entender o prox passo
const form = document.querySelector('#OpcoesJS'); //Funciona como váriavel global para jogar qualquer tag na div pelo AppendChild() para colocar no formulário
var controle2 = '' // Váriavel de controle para as operações da lista


function TrocaValor(){  //Função principal para trocar o valor da primeira "
    controle = document.getElementById('setor/depto').value; // Pega o valor da primeira lista para saber qual a opção selecionada
    if (controle == "Lojas" || controle == 'Gerencia'){ //Caso a opção de depto seja as Lojas
        if(controle2 == 'c'){ //Se o depto for diferente de loja já estiver selecionado ele vai apagar as TAGS criadas pelos comandos anteriores
            const tagLabelAgressor = document.querySelector('#labelForAgressor')  //Pega a Label do nome do agressor
            const tagNomeAgressor  = document.querySelector('#NomeAgressor')      //Pega a Input do nome do agressor
        
             tagLabelAgressor.remove(); tagNomeAgressor.remove(); //Remove todas as linhas do formulário
             console.log(controle2)
        }else if (controle2 == 'a'){//Apaga só a lista de lojas se o número da loja não for selecionado
            const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
            const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
            
            tagLabelForLojas.remove(); tagListaLojas.remove(); //Remove todas as linhas do formulário
            console.log(controle2)
        }else if(controle2 == 'b'){//Apaga a lista de lojas e o nome do agressor pois a lista de lojas já foi preenchido
            const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
            const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
            const tagLabelAgressor = document.querySelector('#labelForAgressor')  //Pega a Label do nome do agressor
            const tagNomeAgressor  = document.querySelector('#NomeAgressor')      //Pega a Input do nome do agressor
            const tagPularLinha    = document.querySelector('#pularLinha')        //Pega o BR 
        
            tagLabelForLojas.remove(); tagListaLojas.remove(); tagLabelAgressor.remove(); tagNomeAgressor.remove(); tagPularLinha.remove();//Remove todas as linhas do formulário
            console.log(controle2)

    }
    
    controle2 = 'a' //Denomina q o usúario escolheu o Depto de Loja mas ainda não selecionou as lojas
        //CRIA A LISTA E A LABEL NA TELA DENTRO DA DIV
     const displayListaLoja = document.createElement('select'); //Cria a seleção de lojas
     displayListaLoja.id = 'listaLojas' //adiciona o ID para puxar os prox valores
     var controleNomeAgressor = "a"; //Cria um controla para sabermos se a lista já foi ativada pela primeira vez o valor tem q ser "a" ou mais de uma vez, valor tem q ser "b"
    
    const labelLojas = document.createElement('label'); //Cria uma label para a lista de lojas
    labelLojas.id = 'labelForLojas' //Coloca um ID para a label da lista de lojas
    labelLojas.htmlFor = "listaLojas" // Cria o FOR para linkar a label na lista de lojas
    labelLojas.textContent = "Selecione a Loja: " // Cria o texto para a lista de lojas
    
    form.appendChild(labelLojas); //Coloca a label da lista de lojas no formulário
    form.appendChild(displayListaLoja); // Coloca a lista de seleção no furmulário
    var numLoja = document.getElementById("listaLojas").value; // Cria uma váriavel para ficar puxando o valor da Lista 
    

    const select = document.querySelector('#listaLojas'); //Pega a lista de loja e prepara para colocar as opções nela

    const Opcao0 = document.createElement('option'); //Cria a opção0 que seria para controle
    Opcao0.value = "";
    Opcao0.textContent = ""

    
    const Opcao1 = document.createElement('option'); //Cria a opção da Loja 01
    Opcao1.value = "Loja 01";
    Opcao1.textContent = "Loja 01"

    const Opcao2 = document.createElement('option'); //Cria a opção da Loja 02
    Opcao2.value = "Loja02";
    Opcao2.textContent = "Loja 02"

    const Opcao3 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao3.value = "Loja03";
    Opcao3.textContent = "Loja 03"

    const Opcao4 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao4.value = "Loja04";
    Opcao4.textContent = "Loja 04"
    
    const Opcao5 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao5.value = "Loja05";
    Opcao5.textContent = "Loja 05"
    
    const Opcao6 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao6.value = "Loja06";
    Opcao6.textContent = "Loja 06"
    
    const Opcao7 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao7.value = "Loja07";
    Opcao7.textContent = "Loja 07"
    
    const Opcao8 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao8.value = "Loja08";
    Opcao8.textContent = "Loja 08"
    
    const Opcao9 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao9.value = "Loja09";
    Opcao9.textContent = "Loja 09"
    
    const Opcao10 = document.createElement('option'); //Cria a opção da Loja 03
    Opcao10.value = "Loja10";
    Opcao10.textContent = "Loja 10"
    
    select.appendChild(Opcao0); select.appendChild(Opcao1); select.appendChild(Opcao2); select.appendChild(Opcao3); select.appendChild(Opcao4); select.appendChild(Opcao5); select.appendChild(Opcao6); select.appendChild(Opcao7); select.appendChild(Opcao8); select.appendChild(Opcao9); select.appendChild(Opcao10); //Coloca todas as opções dentro da lista de lojas


    displayListaLoja.addEventListener('change', function SelecaoLoja(){ //Cria uma input e a label para o usuario colocar o nome do agressor
        controle2 = 'b' // Denomina que o usúario selecionou o Depto de Lojas e selecionou o número de lojas

        const labelForAgressor = document.createElement('label') // Cria a Label para a Input do nome do agressor
        labelForAgressor.id = "labelForAgressor" //Cria um ID para a label
        labelForAgressor.htmlFor = 'NomeAgressor' // Linka a label com a input
        labelForAgressor.textContent = 'Digite o nome do agressor: '// Coloca o texto na label 

        const inputNomeAgressor = document.createElement('input') //Cria a input para o nome do agressor
        inputNomeAgressor.id = 'NomeAgressor' // Cria o ID do nome do agressor
        inputNomeAgressor.type = Text //Define o tipo de input que vai ser

        const pularLinha = document.createElement('br') //Cria a TAG BR para pular a linha
        pularLinha.id = 'pularLinha'

        form.appendChild(pularLinha)       //Coloca o BR no formulário
        form.appendChild(labelForAgressor) //Coloca a label no formulário
        form.appendChild(inputNomeAgressor) //Coloca o input no formulário 
    } )
       
}else if(controle == '') {   //Caso seja selecionada a opção vazia, apaga tudo que já havia sido criado
    
    if (controle2 == 'a'){//Apaga só a lista de lojas se o número da loja não for selecionado
        const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
        const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
        

        tagLabelForLojas.remove(); tagListaLojas.remove(); //Remove todas as linhas do formulário
        console.log(controle2)

    }else if(controle2 == 'b'){//Apaga a lista de lojas e o nome do agressor pois a lista de lojas já foi preenchido
            const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
            const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
            const tagLabelAgressor = document.querySelector('#labelForAgressor')  //Pega a Label do nome do agressor
            const tagNomeAgressor  = document.querySelector('#NomeAgressor')      //Pega a Input do nome do agressor
            const tagPularLinha    = document.querySelector('#pularLinha')        //Pega o BR 
            
            tagLabelForLojas.remove(); tagListaLojas.remove(); tagLabelAgressor.remove(); tagNomeAgressor.remove(); tagPularLinha.remove(); //Remove todas as linhas do formulário
            console.log(controle2)

    } else if(controle2 == 'c'){ //Se o depto for diferente de loja já estiver selecionado ele vai apagar as TAGS criadas pelos comandos anteriores
        const tagLabelAgressor = document.querySelector('#labelForAgressor')  //Pega a Label do nome do agressor
        const tagNomeAgressor  = document.querySelector('#NomeAgressor')      //Pega a Input do nome do agressor
    
         tagLabelAgressor.remove(); tagNomeAgressor.remove(); //Remove todas as linhas do formulário
         console.log(controle2)         
    }
    controle2 = ''
}else {
    console.log(controle2)
    const labelForAgressor = document.createElement('label') // Cria a Label para a Input do nome do agressor
    labelForAgressor.id = "labelForAgressor" //Cria um ID para a label
    labelForAgressor.htmlFor = 'NomeAgressor' // Linka a label com a input
    labelForAgressor.textContent = 'Digite o nome do agressor: '// Coloca o texto na label 
    
    const inputNomeAgressor = document.createElement('input') //Cria a input para o nome do agressor
    inputNomeAgressor.id = 'NomeAgressor' // Cria o ID do nome do agressor
    inputNomeAgressor.type = Text //Define o tipo de input que vai ser
    
    if (controle2 == 'a'){//Se o numero da loja NÃO estiver selecionado ele vai apagar as TAGS criadas pelos comandos anteriores
        const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
        const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
        
        tagLabelForLojas.remove(); tagListaLojas.remove(); //Remove todas as linhas do formulário
        
        form.appendChild(labelForAgressor) //Coloca a label no formulário
        form.appendChild(inputNomeAgressor) //Coloca o input no formulário  
            console.log(controle2)
        }else if(controle2 == 'b'){ //Se o numero da loja já estiver selecionado ele vai apagar as TAGS criadas pelos comandos anteriores
            const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
            const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
            const tagLabelAgressor = document.querySelector('#labelForAgressor')  //Pega a Label do nome do agressor
            const tagNomeAgressor  = document.querySelector('#NomeAgressor')      //Pega a Input do nome do agressor
            const tagPularLinha    = document.querySelector('#pularLinha')        //Pega p BR 

            tagLabelForLojas.remove(); tagListaLojas.remove(); tagLabelAgressor.remove(); tagNomeAgressor.remove(); tagPularLinha.remove(); //Remove todas as linhas do formulário
            
            form.appendChild(labelForAgressor) //Coloca a label no formulário
            form.appendChild(inputNomeAgressor) //Coloca o input no formulário  
            console.log(controle2)
        }else if(controle2 == 'c'){ //Se foi selecionado sem ser a opção lojas
            const tagLabelForLojas = document.querySelector('#labelForLojas')     //Pega a Label da lista de Lojas
            const tagListaLojas    = document.querySelector('#listaLojas')        //Pega a Lista de lojas
            const tagLabelAgressor = document.querySelector('#labelForAgressor')  //Pega a Label do nome do agressor
            const tagNomeAgressor  = document.querySelector('#NomeAgressor')      //Pega a Input do nome do agressor
            
            tagLabelForLojas.remove(); tagListaLojas.remove(); tagLabelAgressor.remove(); tagNomeAgressor.remove(); //Remove todas as linhas do formulário
            console.log(controle2)
        }

        controle2 = 'c' //Denomina que o Depto foi diferente de Lojas ou Nulo então vai adicionar a Label e o Input do agressor
        
        
        form.appendChild(labelForAgressor) //Coloca a label no formulário
        form.appendChild(inputNomeAgressor) //Coloca o input no formulário  
        console.log(controle2)
    }
} 