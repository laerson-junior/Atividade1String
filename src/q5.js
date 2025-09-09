// a Funçao criada -->(cortePalavra)<--  ela corta o nome e retorna em  formato abreviado com a inicial 
function cortePalavra(nome) {
  // A função split(' ') divide a string no espaço, criando um array com as palavras
  let partes = nome.split(' ');  

  // Retorna o primeiro nome completo + a inicial do segundo nome + "JR"
  return partes[0] + ' ' + partes[1].charAt(0) + '. ' + 'JR'; 
}

// Abrevia o nome "Robbert Downey Junior" para "Robbert D. JR"
console.log(cortePalavra("Robbert Downey Junior"));  
//  resultado final -->"Robbert D. JR"<--
