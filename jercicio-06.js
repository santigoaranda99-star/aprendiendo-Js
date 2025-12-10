let array=[6,-7, 8,-9,10]

function cuantosPositivos(array){
    let arr=[]

    for (let i=0; i < array.length; i++){
        if (array[i]> 0){
            arr.push(array[i])
        }
    
    }
return "los numeros positivos son "+ arr;
}
console.log (cuantosPositivos([6,-7, 8,-9,10]))