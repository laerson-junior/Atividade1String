//a  Função criada --->(cortePalavra)<---  ela corta um número especificado de caracteres da  string a partir do início
function cortePalavra(texto, quantidade) {
  // O método slice() recorta a string de acordo com o parametro que foi definido
  // exemplo de 0 até 'quantidade',  pega os primeiros 'quantidade' caracteres
  return texto.slice(0, quantidade);  
}

//  Corta os primeiros 4 caracteres da string "paralelepípedo"
console.log(cortePalavra("paralelepípedo", 4));  
// resultado -->"para"<--  e descarta o resto
