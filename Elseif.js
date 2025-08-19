/* 
if.(SE)
Else (se Não)
Else if
*/
const temperature = 30
if (temperature === 36) {
    console.log('A temperatura está normal')
} else if (temperature > 36 && temperature <= 40) {
    console.log('Você está febre')
} else if (temperature > 40) {
    console.log('está com MUITA febre')

}
    
else {
    console.log('Você está com hipotermia')
}
