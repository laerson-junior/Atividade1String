// Função criada pra verificar se a variável é do tipo String
function analisaString(verificar) {
  // O operador typeof  ele verifica o tipo que esta escrito  que sera o 'verificar' e compara com 'string'
  return typeof verificar === 'string';  // Retorna true se apos verificar for uma string, caso nao seja ele retorna false
}

// Teste 1: Verificando se oq esta escrito --> 'junior'<--- é do tipo string
console.log(analisaString('junior'));  // true  verdadeiro ,'junior' é uma string

// Teste 2: Verifica se o array [3, 2, 1] é do tipo string
console.log(analisaString([3, 2, 1]));  // false falso, pois [3, 2, 1] é um array (tipo object), não uma string
