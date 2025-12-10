function toPair(arrayobjetos){
    let pares =[]

    for (let i=0; i < arrayobjetos.length; i++){
        let objeto = arrayobjetos[i]
        for (let clave in objeto){
            pares.push([clave, objeto[clave]])
        }
    }
return pares
}
console.log(toPair([ { nombre: "Camila", edad: 14},
     {nombre: "Sara", edad: 19}
    ]))