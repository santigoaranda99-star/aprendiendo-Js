let array= [23,24,25,26,27,28,29];

function getMenorMayor(array){
    let mayor=array[0]
    let menor=array[0]

for (let i=1; i < array.length; i++){
    if (array[i]> mayor)
        mayor= array[i]
    if (array[i]<menor)
        menor= array[i]
}return " El numero mayor es "+ mayor +" El numero menor "+ menor
}console.log(getMenorMayor([23,24,25,26,27,28,29]))