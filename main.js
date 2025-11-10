



const PROPINA_BAJA = 0.10;      
const PROPINA_MEDIA = 0.15;     
const PROPINA_ALTA = 0.20;      

let montoCuenta = 0;
let porcentajePropina = 0;
let montoPropina = 0;
let totalPagar = 0;

const opcionesServicio = [
    "1 - Servicio Regular (10%)",
    "2 - Buen Servicio (15%)",
    "3 - Excelente Servicio (20%)"
];



function mostrarOpciones() {
    let menu = "=== CALCULADORA DE PROPINAS ===\n\n";
    menu += "Seleccione el nivel de servicio:\n\n";
    
    for (let i = 0; i < opcionesServicio.length; i++) {
        menu += opcionesServicio[i] + "\n";
    }
    
    menu += "\nIngrese su opción (1, 2 o 3):";
    return menu;
}

function calcularPropina(monto, porcentaje) {
    return monto * porcentaje;
}

function calcularTotal(monto, propina) {
    return monto + propina;
}

function validarMonto(monto) {
    if (isNaN(monto) || monto <= 0) {
        return false;
    }
    return true;
}


function mostrarResultado(cuenta, propina, total, porcentaje) {
    let resultado = "=== RESULTADO ===\n\n";
    resultado += `Cuenta: $${cuenta.toFixed(2)}\n`;
    resultado += `Propina (${porcentaje}%): $${propina.toFixed(2)}\n`;
    resultado += `━━━━━━━━━━━━━━━━━━━\n`;
    resultado += `💰 TOTAL A PAGAR: $${total.toFixed(2)}`;
    
    alert(resultado);
    console.log("=== CÁLCULO REALIZADO ===");
    console.log("Cuenta: $" + cuenta);
    console.log("Propina: $" + propina);
    console.log("Total: $" + total);
}



function iniciarCalculadora() {
    console.log("=== CALCULADORA DE PROPINAS INICIADA ===");
    alert("¡Bienvenido a la Calculadora de Propinas! 🍽️");
    
    let continuar = true;
    
    while (continuar) {
        
        let inputMonto = prompt("Ingrese el monto total de la cuenta:");
        montoCuenta = parseFloat(inputMonto);
        
        if (!validarMonto(montoCuenta)) {
            alert("❌ Error: Debe ingresar un monto válido mayor a 0");
            console.log("Error: Monto inválido ingresado");
            continue; 
        }
        
        let opcion = prompt(mostrarOpciones());
        
        switch (opcion) {
            case "1":
                porcentajePropina = PROPINA_BAJA;
                break;
            case "2":
                porcentajePropina = PROPINA_MEDIA;
                break;
            case "3":
                porcentajePropina = PROPINA_ALTA;
                break;
            default:
                alert("❌ Opción inválida. Intente nuevamente");
                console.log("Error: Opción inválida seleccionada");
                continue; 
        }
        
        montoPropina = calcularPropina(montoCuenta, porcentajePropina);
        totalPagar = calcularTotal(montoCuenta, montoPropina);
        
        let porcentajeTexto = (porcentajePropina * 100);
        mostrarResultado(montoCuenta, montoPropina, totalPagar, porcentajeTexto);
        
        continuar = confirm("¿Desea calcular otra propina?");
        
        if (!continuar) {
            alert("¡Gracias por usar la calculadora! 👋");
            console.log("=== CALCULADORA FINALIZADA ===");
        }
    }
}

iniciarCalculadora();