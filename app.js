let valorTotal = 0;
let seguirComprando = true;

function appRestaurante(){
while (seguirComprando) {
    let ingreso = prompt("Bienvenido a Rincón del Sabor\n\nMenú:\n1 - Hamburguesa ($2500)\n2 - Pizza ($3000)\n3 - Empanadas ($1500)\n4 - gaseosa ($1500) \n5 - tamales ($3500)\n6 - Finalizar compra\n\nElegí una opción:");

    Productos = parseInt(ingreso);

    switch (Productos) {
        case 1:
            valorTotal += 2500;
            alert("Agregaste una Hamburguesa al carrito. Total: $" + valorTotal);
            break;
        case 2:
            valorTotal += 3000;
            alert("Agregaste una Pizza al carrito. Total: $" + valorTotal);
            break;
        case 3:
            valorTotal += 1500;
            alert("Agregaste una Empanada al carrito. Total: $" + valorTotal);
            break;
        case 4:
            valorTotal += 1500;
            alert("Agregaste una Gaseosa al carrito. Total: $" + valorTotal);
            break;
        case 5:
            valorTotal += 3500;
            alert("Agregaste un Tamal al carrito. Total: $" + valorTotal);
            break;
        case 6:
            seguirComprando = false;
            alert("Gracias por tu compra. El total es: $" + valorTotal);
            break;
        default:
            alert("Opción no válida. Por favor, elige una opción del menú.");
            break;

    }
}}

appRestaurante()
