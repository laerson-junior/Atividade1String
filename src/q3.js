//  a Função criada --->(separaPalavra)<-- ela  separa uma string em palavras usando o espaço como parametro
function separaPalavra(separa) {
  //  O split(' ') divide a string onde houver espaços e retorna um array com as palavras
    return separa.split(' ');  
}

//  Separa -->"Dragon Ball"<-- em um array 
console.log(separaPalavra("Dragon Ball"));  
// Resultado  ---> ["Dragon", "Ball"]<---

//  Separando "Cavaleiro dos Zodíaco" 
console.log(separaPalavra("Cavaleiro dos Zodíaco"));  
// Resultado ---> ["Cavaleiro", "dos", "Zodíaco"]<--- 
