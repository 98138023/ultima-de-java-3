/* Continuação dos operadores lógicos 
&& → E → pessoa exigente/ pessoa obediente
true && true → true
true && false → false   
false && true → false

|| → OU → tanto faz /filho esperto
true && true → true
true && false → true
false && false → false
! → NÃO → pessoa indecisa
!true = false
!false = true


*/









/*console.log(false && true && true && true);*/ 
/*console.log(false || false ||false || true);*/
/*console.log(!true )*/

const digitarASenha = false;
const digitarOToken = false;
const numeroDaConta = false;
if(digitarASenha || digitarOToken || numeroDaConta) {
    console.log("Acesso permitido");
}else {
    console.log("Acesso negado");
 }
// 1º mariaazinha é exigente. Ela nao quer o joaozinho
// Bonito &&(E) inteligente &&(E) progranamador &&(E) tem que ter carro //A mariaazinha quer isso
// Não É bonito / Inteligente /programador /tem carro //Joaozinho




//2ºLuluzinha não é tão exigente. Ela quer o paulinho
// Bonito ||(OU) inteligente ||(OU) progranamador ||(OU) tem que ter carro // Luluzinha 
//não é Bonito / Burro /programador /não tem carro // paulinho 