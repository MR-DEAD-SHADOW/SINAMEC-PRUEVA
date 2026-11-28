// LISTA DE DOCUMENTOS DE LA PLATAFORMA
// Para agregar un documento: sube el PDF a su carpeta y copia una línea { ... } como las de abajo.
// Separa cada línea con una coma.
// Categorías: temario, presentaciones, practicas, ejercicios-propuestos, ejercicios-resueltos
// "descargable": true  -> muestra el botón "Descargar PDF"
// "descargable": false -> solo se puede ver en línea
window.DOCUMENTOS = [
  {"titulo": "Temario de Electricidad y Magnetismo", "archivo": "documentos/temario/temario-electricidad-y-magnetismo.pdf", "categorias": ["temario"], "tipo": "PDF", "descripcion": "11 páginas · programa del curso", "descargable": true},
  {"titulo": "Unidad 1. Electrostática", "archivo": "documentos/presentaciones/electrostatica.pdf", "categorias": ["presentaciones"], "tipo": "PDF", "descripcion": "21 páginas · Ing. Carlos Alberto López Ortiz", "descargable": false},
  {"titulo": "4. Capacitores y dieléctricos", "archivo": "documentos/presentaciones/capacitores-y-dielectricos.pdf", "categorias": ["presentaciones"], "tipo": "PDF", "descripcion": "23 páginas · Ing. Carlos Alberto López Ortiz", "descargable": false},
  {"titulo": "Condensadores", "archivo": "documentos/presentaciones/condensadores.pdf", "categorias": ["presentaciones"], "tipo": "PPT", "descripcion": "Presentación · 32 diapositivas", "descargable": false},
  {"titulo": "Tipos de capacitores", "archivo": "documentos/presentaciones/tipos-de-capacitores.pdf", "categorias": ["presentaciones"], "tipo": "PPT", "descripcion": "Presentación · 3 diapositivas", "descargable": false},
  {"titulo": "Ley de Ohm y corriente eléctrica", "archivo": "documentos/presentaciones/ley-de-ohm.pdf", "categorias": ["presentaciones"], "tipo": "PPT", "descripcion": "Presentación · 42 diapositivas", "descargable": false},
  {"titulo": "Práctica 1. Instrumentos de medición", "archivo": "documentos/practicas/practica-1-instrumentos-de-medicion.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "11 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Práctica 2. Carga y campo eléctrico", "archivo": "documentos/practicas/practica-2-carga-y-campo-electrico.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "12 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Práctica 3. Armado de una fuente de voltaje", "archivo": "documentos/practicas/practica-3-fuente-de-voltaje.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "10 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Práctica 4. Capacitores serie, paralelo y mixto", "archivo": "documentos/practicas/practica-4-capacitores.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "10 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Práctica 5. Ley de Ohm", "archivo": "documentos/practicas/practica-5-ley-de-ohm.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "13 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Práctica 6. Arreglo de resistores", "archivo": "documentos/practicas/practica-6-arreglo-de-resistores.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "9 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Práctica 7. Leyes de Kirchhoff", "archivo": "documentos/practicas/practica-7-leyes-de-kirchhoff.pdf", "categorias": ["practicas"], "tipo": "PDF", "descripcion": "9 páginas · Laboratorio de Física", "descargable": true},
  {"titulo": "Problemas propuestos y resueltos de Electromagnetismo", "archivo": "documentos/ejercicios-propuestos/Problemas_Propuestos_y_Resueltos_de_Electromagnetismo.pdf", "categorias": ["ejercicios-propuestos"], "tipo": "PDF", "descripcion": "Rodrigo Chi Durán · Universidad de Chile", "descargable": false},
  {"titulo": "Ejercicios resueltos de electrostática: Ley de Coulomb, campo y potencial eléctrico", "archivo": "documentos/ejercicios-resueltos/ejercicios-resueltos-electrostatica.pdf", "categorias": ["ejercicios-resueltos"], "tipo": "PDF", "descripcion": "58 páginas · resueltos paso a paso", "descargable": false}
];

// SIMULADORES (se abren en una pestaña nueva)
// Para agregar uno, copia una línea y cambia "nombre", "tema" y "url". Los temas iguales se agrupan juntos.
window.SIMULADORES = [
  {"nombre": "Ley de Ohm", "tema": "Electricidad y circuitos", "url": "https://phet.colorado.edu/sims/html/ohms-law/latest/ohms-law_all.html?locale=es"},
  {"nombre": "Leyes de Kirchhoff", "tema": "Electricidad y circuitos", "url": "https://studyfi.com/lab/es/circuits/kirchhoff/"},
  {"nombre": "Capacitancia", "tema": "Electricidad y circuitos", "url": "https://explerify.com/simulator-parallel-plate-capacitor/#simulator"},
  {"nombre": "Campo eléctrico", "tema": "Electricidad y circuitos", "url": "https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_all.html?locale=es"},
  {"nombre": "Ley de Coulomb", "tema": "Electricidad y circuitos", "url": "https://phet.colorado.edu/en/simulations/coulombs-law"},
  {"nombre": "Magnetismo y campo magnético", "tema": "Magnetismo", "url": "https://phet.colorado.edu/sims/html/magnets-and-electromagnets/latest/magnets-and-electromagnets_all.html?locale=es"},
  {"nombre": "Campo magnético", "tema": "Magnetismo", "url": "https://physandbox.com/es/electricity/magnetic-field?s=0.4&d=19"},
  {"nombre": "Fuerza de Lorentz", "tema": "Magnetismo", "url": "https://www.walter-fendt.de/html5/phes/lorentzforce_es.htm"},
  {"nombre": "Ley de Faraday", "tema": "Inducción electromagnética", "url": "https://phet.colorado.edu/sims/html/faradays-law/latest/faradays-law_all.html?locale=es"},
  {"nombre": "Ley de Lenz", "tema": "Inducción electromagnética", "url": "https://physics-simulations.org/es/simulacion/ley-de-lenz/"},
  {"nombre": "Inductancia", "tema": "Inducción electromagnética", "url": "https://everycircuit.com/circuit/6386027431198720/simulador-de-inductancia"},
  {"nombre": "Principios del transformador", "tema": "Inducción electromagnética", "url": "https://mechsimulator.com/tools/transformer/"},
  {"nombre": "Ecuaciones de Maxwell", "tema": "Inducción electromagnética", "url": "https://simulacionesmaxwell-gcg.streamlit.app/Ley_de_Gauss_B"},
  {"nombre": "Más simuladores Plus", "tema": "Más simuladores", "url": "https://physics-simulations.org/es/simulacion/lineas-de-campo-electrico/"}
];
