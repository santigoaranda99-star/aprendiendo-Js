function precioCompleto(precio,impuesto){
    let tottal = (precio+(precio *impuesto))
    return tottal
}
console.log(precioCompleto(564.03, 0.19))