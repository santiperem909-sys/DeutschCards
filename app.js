
// =========================================
// VOCABULARIO INICIAL
// =========================================

const colecciones = {

    "Animales": `
der Hund;El perro
die Katze;El gato
der Vogel;El pájaro
das Pferd;El caballo
die Kuh;La vaca
der Fisch;El pez
die Maus;El ratón
das Kaninchen;El conejo
das Schwein;El cerdo
das Schaf;La oveja`,

    "Comida": `
der Apfel;La manzana
die Banane;El plátano
das Brot;El pan
die Milch;La leche
das Wasser;El agua
der Käse;El queso
das Ei;El huevo
das Fleisch;La carne
der Reis;El arroz
die Kartoffel;La patata
die Tomate;El tomate
der Kaffee;El café
der Tee;El té
der Zucker;El azúcar
das Salz;La sal`,

    "Casa": `
das Haus;La casa
die Wohnung;La vivienda
der Tisch;La mesa
der Stuhl;La silla
das Bett;La cama
die Tür;La puerta
das Fenster;La ventana
die Küche;La cocina
das Badezimmer;El baño
das Zimmer;La habitación`,

    "Familia": `
die Mutter;La madre
der Vater;El padre
der Bruder;El hermano
die Schwester;La hermana
der Sohn;El hijo
die Tochter;La hija
die Eltern;Los padres
das Kind;El niño
der Großvater;El abuelo
die Großmutter;La abuela`,

    "Verbos": `
sein;Ser o estar
haben;Tener
machen;Hacer
gehen;Ir
kommen;Venir
essen;Comer
trinken;Beber
schlafen;Dormir
sprechen;Hablar
lernen;Aprender
arbeiten;Trabajar
lesen;Leer
schreiben;Escribir
sehen;Ver
hören;Oír o escuchar
kaufen;Comprar
verstehen;Entender
brauchen;Necesitar
wohnen;Vivir o residir
spielen;Jugar`,

    "Adjetivos": `
groß;Grande
klein;Pequeño
gut;Bueno
schlecht;Malo
schön;Bonito
alt;Viejo
jung;Joven
schnell;Rápido
langsam;Lento
teuer;Caro
billig;Barato
kalt;Frío
warm;Cálido
einfach;Fácil o sencillo
schwierig;Difícil`,

    "Tiempo": `
heute;Hoy
morgen;Mañana
gestern;Ayer
jetzt;Ahora
immer;Siempre
nie;Nunca
der Tag;El día
die Woche;La semana
der Monat;El mes
das Jahr;El año`,

    "Expresiones": `
Hallo;Hola
Tschüss;Adiós
Guten Morgen;Buenos días
Guten Abend;Buenas tardes o noches
Gute Nacht;Buenas noches
Danke;Gracias
Bitte;Por favor o de nada
Entschuldigung;Perdón o disculpe
Wie geht es dir?;¿Cómo estás?
Ich verstehe nicht;No entiendo`,

    "Colores": `
rot;Rojo
blau;Azul
grün;Verde
gelb;Amarillo
orange;Naranja
rosa;Rosa
lila;Morado
braun;Marrón
schwarz;Negro
weiß;Blanco
grau;Gris
hellblau;Azul claro
dunkelblau;Azul oscuro`,

    "Números": `
null;Cero (0)
eins;Uno (1)
zwei;Dos (2)
drei;Tres (3)
vier;Cuatro (4)
fünf;Cinco (5)
sechs;Seis (6)
sieben;Siete (7)
acht;Ocho (8)
neun;Nueve (9)
zehn;Diez (10)
elf;Once (11)
zwölf;Doce (12)
dreizehn;Trece (13)
vierzehn;Catorce (14)
fünfzehn;Quince (15)
sechzehn;Dieciséis (16)
siebzehn;Diecisiete (17)
achtzehn;Dieciocho (18)
neunzehn;Diecinueve (19)
zwanzig;Veinte (20)`,

    "Transporte": `
das Auto;El coche
der Bus;El autobús
der Zug;El tren
das Fahrrad;La bicicleta
das Flugzeug;El avión
das Motorrad;La motocicleta
das Schiff;El barco
das Taxi;El taxi
die U-Bahn;El metro
die Straßenbahn;El tranvía
der Bahnhof;La estación de tren
der Flughafen;El aeropuerto
die Haltestelle;La parada
die Fahrkarte;El billete
die Straße;La calle
die Brücke;El puente
die Ampel;El semáforo
fahren;Ir en un vehículo
fliegen;Volar
der Fahrer;El conductor`

};

// =========================================
// VARIABLES Y ALMACENAMIENTO
// =========================================

const $ = id => document.getElementById(id);

let palabras = [];

let totalAciertos = 0;
let totalFallos = 0;

let pendientes = [];
let aciertos = 0;
let fallos = 0;

let cantidadInicial = 0;
let girada = false;
let idioma = 0;
let editando = -1;

let memoriaAnterior = {};
let almacenamientoSeguro = true;

let seleccionGrupos = new Set();

function normalizar(texto) {
    return texto.trim().toLowerCase()
        .replace(/\s+/g, " ");
}

function cargarDatos() {

    try {

        let datos = localStorage.getItem("deutschcards");

        if (datos !== null) {

            let guardado = JSON.parse(datos);

            if (!Array.isArray(guardado.palabras)) {
                throw new Error("Datos incorrectos");
            }

            palabras = guardado.palabras;

            totalAciertos = guardado.aciertos || 0;
            totalFallos = guardado.fallos || 0;

        } else {

            for (let categoria in colecciones) {

                colecciones[categoria].trim()
                    .split("\n").forEach(linea => {

                    let partes = linea.split(";");

                    palabras.push([
                        partes[0].trim(),
                        partes[1].trim(),
                        categoria
                    ]);
                });
            }
        }

    } catch (error) {

        almacenamientoSeguro = false;

        alert(
            "No se pudieron leer tus datos guardados. " +
            "No se sobrescribirán."
        );
    }

    try {

        memoriaAnterior = JSON.parse(
            localStorage.getItem("memoriaAprendizaje")
            || "{}"
        ) || {};

    } catch (error) {
        memoriaAnterior = {};
    }

    palabras.forEach(palabra => {

        if (!palabra[3]) {

            let clave = JSON.stringify(
                palabra.slice(0, 3)
            );

            let anterior = memoriaAnterior[clave];

            palabra[3] = {
                racha: anterior ? anterior.racha || 0 : 0,
                aciertos: anterior ? anterior.aciertos || 0 : 0,
                fallos: anterior ? anterior.fallos || 0 : 0,
                grupo: 0
            };
        }
    });

    palabras.forEach(palabra => {

        if (!palabra[3].grupo) {
            asignarGrupo(palabra);
        }
    });

    if (almacenamientoSeguro) {
        guardarDatos();
    }
}

function guardarDatos() {

    if (!almacenamientoSeguro) return false;

    try {

        localStorage.setItem(
            "deutschcards",
            JSON.stringify({
                palabras: palabras,
                aciertos: totalAciertos,
                fallos: totalFallos
            })
        );

        return true;

    } catch (error) {

        alert("No se pudieron guardar los cambios.");

        return false;
    }
}

// =========================================
// GRUPOS AUTOMÁTICOS
// =========================================

function asignarGrupo(palabra) {

    let mismaCategoria = palabras.filter(p =>
        p !== palabra &&
        p[2] === palabra[2] &&
        p[3] &&
        p[3].grupo > 0
    );

    let ultimo = Math.max(
        0,
        ...mismaCategoria.map(p => p[3].grupo)
    );

    if (ultimo === 0) {

        palabra[3].grupo = 1;

    } else {

        let ocupadas = mismaCategoria.filter(p =>
            p[3].grupo === ultimo
        ).length;

        palabra[3].grupo =
            ocupadas >= 5 ? ultimo + 1 : ultimo;
    }
}

function claveGrupo(palabra) {

    return JSON.stringify([
        palabra[2],
        palabra[3].grupo
    ]);
}

function obtenerGrupos(categoria = "") {

    let grupos = new Map();

    palabras.forEach(palabra => {

        if (categoria && palabra[2] !== categoria) {
            return;
        }

        let clave = claveGrupo(palabra);

        if (!grupos.has(clave)) {

            grupos.set(clave, {
                clave: clave,
                categoria: palabra[2],
                numero: palabra[3].grupo,
                palabras: []
            });
        }

        grupos.get(clave).palabras.push(palabra);
    });

    return [...grupos.values()].sort((a, b) =>
        a.categoria.localeCompare(b.categoria) ||
        a.numero - b.numero
    );
}

// =========================================
// ESTADO DE APRENDIZAJE
// =========================================

function estadoPalabra(palabra) {

    let datos = palabra[3];

    if (datos.racha >= 3) {
        return "dominadas";
    }

    if (datos.aciertos === 0 && datos.fallos === 0) {
        return "nuevas";
    }

    return "aprendizaje";
}

function nombreEstado(palabra) {

    let estado = estadoPalabra(palabra);

    if (estado === "dominadas") return "Dominada";

    if (estado === "nuevas") return "Sin estudiar";

    return "En aprendizaje";
}

function claseEstado(palabra) {

    let estado = estadoPalabra(palabra);

    if (estado === "dominadas") return "dominado";

    if (estado === "nuevas") return "nuevo";

    return "aprendiendo";
}

function cumpleEstado(palabra, estado) {

    let actual = estadoPalabra(palabra);

    return estado === "todas" ||
           (estado === "pendientes" &&
            actual !== "dominadas") ||
           actual === estado;
}

function registrarAprendizaje(
    palabra, correcta, manual = false
) {

    let datos = palabra[3];

    if (correcta) {

        datos.aciertos++;

        datos.racha = manual
            ? 3
            : Math.min(3, datos.racha + 1);

    } else {

        datos.fallos++;
        datos.racha = 0;
    }
}

// =========================================
// NAVEGACIÓN
// =========================================

function mostrarPantalla(nombre) {

    document.querySelectorAll(".pantalla")
        .forEach(pantalla => {

        pantalla.style.display = "none";
    });

    $(nombre).style.display = "block";

    if (nombre === "menu") {
        actualizarMenu();
    }

    if (nombre === "vocabulario") {
        actualizarFiltroCategorias();
        actualizarFiltroGrupos();
    }

    window.scrollTo(0, 0);
}

// =========================================
// CATEGORÍAS
// =========================================

function obtenerCategorias() {

    return [...new Set(
        palabras.map(p => p[2])
    )].sort();
}

function categoriaReal(nombre) {

    return obtenerCategorias().find(c =>
        normalizar(c) === normalizar(nombre)
    ) || nombre.trim();
}

function llenarSelector(id, opciones, primera) {

    let selector = $(id);
    let anterior = selector.value;

    selector.innerHTML = "";

    selector.add(new Option(primera, ""));

    opciones.forEach(opcion => {

        selector.add(new Option(opcion, opcion));
    });

    if (opciones.includes(anterior)) {
        selector.value = anterior;
    }
}

function actualizarMenu() {

    let categorias = obtenerCategorias();

    $("totalPalabras").textContent =
        palabras.length + " palabras";

    $("totalCategorias").textContent =
        categorias.length + " categorías";

    let intentos = totalAciertos + totalFallos;

    let precision = intentos
        ? Math.round(totalAciertos / intentos * 100)
        : 0;

    $("progresoTotal").textContent =
        "Aciertos: " + totalAciertos +
        " · Fallos: " + totalFallos +
        " · Precisión: " + precision + "%";

    let nuevas = palabras.filter(p =>
        estadoPalabra(p) === "nuevas"
    ).length;

    let aprendizaje = palabras.filter(p =>
        estadoPalabra(p) === "aprendizaje"
    ).length;

    let dominadas = palabras.filter(p =>
        estadoPalabra(p) === "dominadas"
    ).length;

    $("totalNuevas").textContent = nuevas;

    $("totalAprendizaje").textContent = aprendizaje;

    $("totalDominadas").textContent = dominadas;

    let porcentaje = palabras.length
        ? Math.round(dominadas / palabras.length * 100)
        : 0;

    $("progresoGeneral").style.width =
        porcentaje + "%";

    $("porcentajeDominado").textContent =
        porcentaje + "% del vocabulario dominado";

    llenarSelector("categoria", categorias, "Todas");

    let sugerencias = $("categoriasDisponibles");

    sugerencias.innerHTML = "";

    categorias.forEach(c => {

        let opcion = document.createElement("option");

        opcion.value = c;

        sugerencias.appendChild(opcion);
    });

    actualizarGrupos();
    mostrarProgresoCategorias();
}

// =========================================
// MOSTRAR GRUPOS DE ESTUDIO
// =========================================

function actualizarGrupos() {

    let categoria = $("categoria").value;

    let grupos = obtenerGrupos(categoria);

    seleccionGrupos = new Set(
        grupos.map(g => g.clave)
    );

    dibujarGrupos();
}

function dibujarGrupos() {

    let contenedor = $("listaGrupos");

    contenedor.innerHTML = "";

    let categoria = $("categoria").value;

    let grupos = obtenerGrupos(categoria);

    if (!grupos.length) {

        contenedor.textContent =
            "No hay grupos disponibles.";
    }

    grupos.forEach(grupo => {

        let dominadas = grupo.palabras.filter(p =>
            estadoPalabra(p) === "dominadas"
        ).length;

        let total = grupo.palabras.length;

        let porcentaje = dominadas / total * 100;

        let caja = document.createElement("div");

        caja.className = "grupo";

        let label = document.createElement("label");

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked =
            seleccionGrupos.has(grupo.clave);

        checkbox.onchange = function() {

            if (checkbox.checked) {

                seleccionGrupos.add(grupo.clave);

            } else {

                seleccionGrupos.delete(grupo.clave);
            }

            actualizarCantidad();
        };

        let titulo = categoria
            ? "Grupo " + grupo.numero
            : grupo.categoria + " · Grupo " + grupo.numero;

        label.append(
            checkbox,
            document.createTextNode(
                " " + titulo + " · " + total + " palabras"
            )
        );

        let barra = document.createElement("div");

        barra.className = "barra";

        let relleno = document.createElement("div");

        relleno.className = "relleno";

        relleno.style.width = porcentaje + "%";

        barra.appendChild(relleno);

        let texto = document.createElement("small");

        texto.textContent =
            dominadas + "/" + total + " dominadas" +
            (dominadas === total ? " · Completado" : "");

        caja.append(label, barra, texto);

        contenedor.appendChild(caja);
    });

    actualizarCantidad();
}

function seleccionarGrupos(todos) {

    seleccionGrupos = todos
        ? new Set(
            obtenerGrupos($("categoria").value)
                .map(g => g.clave)
          )
        : new Set();

    dibujarGrupos();
}

function palabrasSeleccionadas() {

    let categoria = $("categoria").value;

    let estado = $("estadoEstudio").value;

    return palabras.filter(p =>

        (!categoria || p[2] === categoria) &&

        seleccionGrupos.has(claveGrupo(p)) &&

        cumpleEstado(p, estado)
    );
}

function actualizarCantidad() {

    let disponibles = palabrasSeleccionadas().length;

    let cantidad = $("cantidad").value;

    let total = cantidad === "todas"
        ? disponibles
        : Math.min(disponibles, Number(cantidad));

    $("cantidadDisponible").textContent =
        total + " palabras para esta lección";
}

// =========================================
// PROGRESO POR CATEGORÍAS
// =========================================

function mostrarProgresoCategorias() {

    let contenedor = $("progresoCategorias");

    contenedor.innerHTML = "";

    obtenerCategorias().forEach(categoria => {

        let lista = palabras.filter(p =>
            p[2] === categoria
        );

        let dominadas = lista.filter(p =>
            estadoPalabra(p) === "dominadas"
        ).length;

        let porcentaje = Math.round(
            dominadas / lista.length * 100
        );

        let caja = document.createElement("div");

        caja.className = "categoriaProgreso";

        let titulo = document.createElement("strong");

        titulo.textContent =
            categoria + " · " + porcentaje + "%";

        let barra = document.createElement("div");

        barra.className = "barra";

        let relleno = document.createElement("div");

        relleno.className = "relleno";

        relleno.style.width = porcentaje + "%";

        barra.appendChild(relleno);

        let texto = document.createElement("small");

        texto.textContent =
            dominadas + " de " +
            lista.length + " dominadas";

        caja.append(titulo, barra, texto);

        contenedor.appendChild(caja);
    });
}

// =========================================
// COMENZAR LECCIÓN
// =========================================

function comenzar() {

    pendientes = palabrasSeleccionadas();

    if (!pendientes.length) {

        alert(
            "No hay palabras disponibles. " +
            "Cambia los grupos o el estado de aprendizaje."
        );

        return;
    }

    idioma = Number($("idioma").value);

    if ($("mezclar").checked) {

        for (let i = pendientes.length - 1; i > 0; i--) {

            let j = Math.floor(
                Math.random() * (i + 1)
            );

            [pendientes[i], pendientes[j]] =
                [pendientes[j], pendientes[i]];
        }
    }

    let cantidad = $("cantidad").value;

    if (cantidad !== "todas") {

        pendientes = pendientes.slice(
            0, Number(cantidad)
        );
    }

    cantidadInicial = pendientes.length;

    aciertos = 0;
    fallos = 0;
    girada = false;

    mostrarPantalla("estudio");
    mostrarTarjeta();
}

// =========================================
// MOSTRAR TARJETA
// =========================================

function mostrarTarjeta() {

    $("aciertos").textContent = aciertos;

    $("fallos").textContent = fallos;

    $("pendientes").textContent =
        pendientes.length;

    $("progreso").style.width =
        (aciertos / cantidadInicial * 100) + "%";

    $("respuestas").style.display = "none";

    girada = false;

    if (!pendientes.length) {

        $("tarjeta").textContent =
            "¡Lección completada!";

        $("contador").textContent =
            "Has acertado todas las palabras";

        $("instrucciones").textContent =
            "Sehr gut! ¡Muy bien!";

        $("estadoActual").textContent = "";

        $("botonAudio").style.display = "none";

        return;
    }

    let palabra = pendientes[0];

    $("tarjeta").textContent = palabra[idioma];

    $("contador").textContent =
        palabra[2] +
        " · Grupo " + palabra[3].grupo +
        " · " + pendientes.length + " pendientes";

    $("estadoActual").textContent =
        nombreEstado(palabra) +
        " · " + palabra[3].racha + "/3 aciertos";

    $("instrucciones").textContent =
        "Intenta recordar y pulsa la tarjeta";

    $("botonAudio").style.display =
        idioma === 0 ? "inline-block" : "none";
}

function girarTarjeta() {

    if (!pendientes.length) return;

    girada = !girada;

    $("tarjeta").textContent =
        pendientes[0][girada ? 1 - idioma : idioma];

    $("respuestas").style.display =
        girada ? "block" : "none";

    $("instrucciones").textContent =
        girada
        ? "¿Te sabías la palabra?"
        : "Pulsa para descubrir la respuesta";

    $("botonAudio").style.display =
        idioma === 0 || girada
        ? "inline-block"
        : "none";
}

// =========================================
// REGISTRAR RESPUESTAS
// =========================================

function responder(correcta, manual = false) {

    if (!girada || !pendientes.length) return;

    let palabra = pendientes.shift();

    registrarAprendizaje(
        palabra, correcta, manual
    );

    if (correcta) {

        aciertos++;
        totalAciertos++;

    } else {

        fallos++;
        totalFallos++;

        pendientes.push(palabra);
    }

    guardarDatos();

    mostrarTarjeta();
}

// =========================================
// PRONUNCIACIÓN
// =========================================

function pronunciarActual() {

    if (!pendientes.length) return;

    if (idioma === 1 && !girada) return;

    if (!("speechSynthesis" in window)) {

        alert("El navegador no admite audio.");

        return;
    }

    let voz = new SpeechSynthesisUtterance(
        pendientes[0][0]
    );

    voz.lang = "de-DE";
    voz.rate = 0.8;

    let voces = speechSynthesis.getVoices();

    let alemana = voces.find(v =>
        v.lang.toLowerCase().startsWith("de")
    );

    if (alemana) voz.voice = alemana;

    voz.onerror = function(evento) {

        if (evento.error !== "interrupted" &&
            evento.error !== "canceled") {

            alert("No se pudo reproducir la voz.");
        }
    };

    speechSynthesis.cancel();

    speechSynthesis.speak(voz);
}

// =========================================
// FILTROS DE VOCABULARIO
// =========================================

function actualizarFiltroCategorias() {

    llenarSelector(
        "filtroCategoria",
        obtenerCategorias(),
        "Todas"
    );
}

function actualizarFiltroGrupos() {

    let selector = $("filtroGrupo");

    let anterior = selector.value;

    let categoria = $("filtroCategoria").value;

    selector.innerHTML = "";

    selector.add(new Option("Todos", ""));

    obtenerGrupos(categoria).forEach(g => {

        let nombre = categoria
            ? "Grupo " + g.numero
            : g.categoria + " · Grupo " + g.numero;

        selector.add(
            new Option(nombre, g.clave)
        );
    });

    if ([...selector.options].some(o =>
        o.value === anterior
    )) {

        selector.value = anterior;
    }

    mostrarVocabulario();
}

function obtenerPalabrasVisibles() {

    let busqueda = normalizar($("buscador").value);

    let categoria = $("filtroCategoria").value;

    let grupo = $("filtroGrupo").value;

    let estado = $("filtroEstado").value;

    return palabras.filter(p =>

        normalizar(p.slice(0, 3).join(" "))
            .includes(busqueda) &&

        (!categoria || p[2] === categoria) &&

        (!grupo || claveGrupo(p) === grupo) &&

        cumpleEstado(p, estado)
    );
}

// =========================================
// MOSTRAR VOCABULARIO
// =========================================

function crearBoton(texto, clase, accion) {

    let boton = document.createElement("button");

    boton.textContent = texto;
    boton.className = clase;
    boton.onclick = accion;

    return boton;
}

function mostrarVocabulario() {

    let lista = $("listaPalabras");

    lista.innerHTML = "";

    let visibles = obtenerPalabrasVisibles();

    visibles.forEach(palabra => {

        let indice = palabras.indexOf(palabra);

        let caja = document.createElement("div");

        caja.className = "palabra";

        let titulo = document.createElement("h3");

        titulo.textContent = palabra[0];

        let traduccion = document.createElement("p");

        traduccion.textContent = palabra[1];

        let categoria = document.createElement("span");

        categoria.className = "etiqueta";

        categoria.dataset.categoria = palabra[2];

        categoria.textContent = palabra[2];

        let grupo = document.createElement("span");

        grupo.className = "etiqueta";

        grupo.textContent =
            "Grupo " + palabra[3].grupo;

        let estado = document.createElement("span");

        estado.className =
            "estado " + claseEstado(palabra);

        estado.textContent = nombreEstado(palabra);

        let progreso = document.createElement("p");

        progreso.textContent =
            palabra[3].racha + "/3 aciertos consecutivos";

        let controles = document.createElement("div");

        controles.append(

            crearBoton(
                "Editar",
                "editar",
                () => editarPalabra(indice)
            ),

            crearBoton(
                "Eliminar",
                "eliminar",
                () => eliminarPalabra(indice)
            ),

            crearBoton(
                estadoPalabra(palabra) === "dominadas"
                ? "Volver a estudiar"
                : "Ya la domino",

                "dominar",

                () => cambiarEstado(indice)
            )
        );

        caja.append(
            titulo,
            traduccion,
            categoria,
            grupo,
            estado,
            progreso,
            controles
        );

        lista.appendChild(caja);
    });

    $("resultadoBusqueda").textContent =
        visibles.length + " palabras encontradas";
}

// =========================================
// CLASIFICACIÓN MANUAL
// =========================================

function cambiarEstado(indice) {

    let palabra = palabras[indice];

    if (estadoPalabra(palabra) === "dominadas") {

        palabra[3].racha = 0;

    } else {

        palabra[3].racha = 3;
    }

    guardarDatos();

    mostrarVocabulario();
}

function clasificarVisibles(dominadas) {

    let visibles = obtenerPalabrasVisibles();

    if (!visibles.length) return;

    let texto = dominadas
        ? "¿Marcar como dominadas "
        : "¿Volver a estudiar ";

    if (!confirm(
        texto + visibles.length + " palabras?"
    )) return;

    visibles.forEach(p => {

        p[3].racha = dominadas ? 3 : 0;
    });

    guardarDatos();

    mostrarVocabulario();
}

// =========================================
// AÑADIR Y EDITAR
// =========================================

function crearPalabra(aleman, espanol, categoria) {

    let palabra = [

        aleman,
        espanol,
        categoriaReal(categoria),

        {
            racha: 0,
            aciertos: 0,
            fallos: 0,
            grupo: 0
        }
    ];

    asignarGrupo(palabra);

    palabras.push(palabra);

    return palabra;
}

function nuevaPalabra() {

    editando = -1;

    $("tituloFormulario").textContent =
        "Nueva palabra";

    $("nuevaAleman").value = "";
    $("nuevaEspanol").value = "";
    $("nuevaCategoria").value = "";

    $("mensaje").textContent = "";

    mostrarPantalla("anadir");
}

function guardarPalabra() {

    let aleman = $("nuevaAleman").value.trim();

    let espanol = $("nuevaEspanol").value.trim();

    let categoria = $("nuevaCategoria").value.trim();

    if (!aleman || !espanol || !categoria) {

        alert("Completa todos los campos.");

        return;
    }

    categoria = categoriaReal(categoria);

    let duplicada = palabras.some((p, i) =>

        i !== editando &&

        normalizar(p[0]) === normalizar(aleman) &&

        normalizar(p[1]) === normalizar(espanol) &&

        p[2] === categoria
    );

    if (duplicada) {

        if (!confirm(
            "Esta palabra ya existe. ¿Añadir igualmente?"
        )) return;
    }

    if (editando === -1) {

        crearPalabra(aleman, espanol, categoria);

    } else {

        let palabra = palabras[editando];

        let cambioCategoria = palabra[2] !== categoria;

        let cambioContenido =
            palabra[0] !== aleman ||
            palabra[1] !== espanol;

        palabra[0] = aleman;
        palabra[1] = espanol;
        palabra[2] = categoria;

        if (cambioContenido) {

            palabra[3].racha = 0;
            palabra[3].aciertos = 0;
            palabra[3].fallos = 0;
        }

        if (cambioCategoria) {

            asignarGrupo(palabra);
        }
    }

    let guardado = guardarDatos();

    actualizarMenu();

    nuevaPalabra();

    $("mensaje").textContent = guardado
        ? "¡Palabra guardada!"
        : "Palabra añadida, pero no guardada permanentemente.";
}

function editarPalabra(indice) {

    editando = indice;

    let palabra = palabras[indice];

    $("tituloFormulario").textContent =
        "Editar palabra";

    $("nuevaAleman").value = palabra[0];

    $("nuevaEspanol").value = palabra[1];

    $("nuevaCategoria").value = palabra[2];

    $("mensaje").textContent = "";

    mostrarPantalla("anadir");
}

function eliminarPalabra(indice) {

    if (!confirm(
        "¿Eliminar " + palabras[indice][0] + "?"
    )) return;

    palabras.splice(indice, 1);

    guardarDatos();

    actualizarMenu();

    actualizarFiltroCategorias();

    actualizarFiltroGrupos();
}

// =========================================
// IMPORTAR VOCABULARIO
// =========================================

function importarPalabras() {

    let categoria = $("categoriaImportar").value.trim();

    let texto = $("textoImportar").value.trim();

    if (!categoria || !texto) {

        $("mensajeImportar").textContent =
            "Escribe la categoría y las palabras.";

        return;
    }

    categoria = categoriaReal(categoria);

    let añadidas = 0;
    let duplicadas = 0;
    let incorrectas = 0;

    texto.split("\n").forEach(linea => {

        if (!linea.trim()) return;

        let partes = linea.split(";");

        if (partes.length !== 2) {

            incorrectas++;

            return;
        }

        let aleman = partes[0].trim();

        let espanol = partes[1].trim();

        if (!aleman || !espanol) {

            incorrectas++;

            return;
        }

        let existe = palabras.some(p =>

            normalizar(p[0]) === normalizar(aleman) &&

            normalizar(p[1]) === normalizar(espanol) &&

            p[2] === categoria
        );

        if (existe) {

            duplicadas++;

        } else {

            crearPalabra(aleman, espanol, categoria);

            añadidas++;
        }
    });

    let guardado = guardarDatos();

    actualizarMenu();

    $("mensajeImportar").textContent =

        "Palabras añadidas: " + añadidas + "\n" +

        "Duplicadas: " + duplicadas + "\n" +

        "Líneas incorrectas: " + incorrectas +

        (guardado ? "" : "\nNo guardadas permanentemente.");

    if (guardado && incorrectas === 0) {

        $("textoImportar").value = "";
    }
}

// =========================================
// PERSONALIZACIÓN
// =========================================

function cambiarTema() {

    let imperial = $("cambiarBandera").checked;

    document.body.classList.toggle(
        "temaImperial", imperial
    );

    try {

        localStorage.setItem(
            "temaBandera",
            imperial ? "imperial" : "actual"
        );

    } catch (error) {
        console.log("No se pudo guardar la bandera.");
    }
}

function cambiarFondo() {

    let fondo = $("colorFondo").value;

    document.body.dataset.fondo = fondo;

    try {

        localStorage.setItem(
            "fondoElegido", fondo
        );

    } catch (error) {
        console.log("No se pudo guardar el fondo.");
    }
}

function cargarPersonalizacion() {

    let bandera = "actual";

    let fondo = "marron";

    try {

        bandera = localStorage.getItem(
            "temaBandera"
        ) || "actual";

        fondo = localStorage.getItem(
            "fondoElegido"
        ) || "marron";

    } catch (error) {
        console.log("No se pudo cargar el estilo.");
    }

    $("cambiarBandera").checked =
        bandera === "imperial";

    document.body.classList.toggle(
        "temaImperial",
        bandera === "imperial"
    );

    $("colorFondo").value = fondo;

    if (!$("colorFondo").value) {

        $("colorFondo").value = "marron";
    }

    document.body.dataset.fondo =
        $("colorFondo").value;
}

// =========================================
// INICIAR APLICACIÓN
// =========================================

cargarDatos();

cargarPersonalizacion();

mostrarPantalla("menu");
