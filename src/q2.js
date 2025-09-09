// a Função criada chamada   -->(ta vazio)<-- verifica se  tem uma string  vazia ou apenas espaços 
function taVazio(espaco) {
  // O metodo trim() remove os espaços em branco do início e do final da string
  // Se a string for vazia, significa que a string original é vazia ou possuia apenas espaços
  return espaco.trim() === '';  // Retorna true se a string for vazia ou tiver dentro só espaços
}

//  Verifica se a string vazia é considerada vazia
console.log(taVazio(''));  // tru verdadeiro , pois a string está vazia

// Verifica se a string 'abc' está vazia
console.log(taVazio('abc'));  // false, pois -->'abc'<--  é strings 

//  Verificando se a string com apenas espaços é considerada vazia
console.log(taVazio('   '));  // true, pois a string contém apenas espaços e será tratada como vazia
