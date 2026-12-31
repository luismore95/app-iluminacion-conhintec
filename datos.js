/* 1. LISTAS: textos exactos del Excel de cálculo de Conhintec, en su mismo orden. El número es el del documento de íconos. */
window.OPC = {
  ubic: { t: 'Ubicación', o: [['Luminaria sobre el puesto de trabajo', 1], ['Luminaria delante del puesto de trabajo', 2], ['Luminaria detrás del puesto de trabajo', 3], ['Luminaria sobre el puesto de trabajo en posicion invertida', 4], ['Luminaria a un lado en forma invertida', 5], ['Luminaria sobre el puesto de trabajo en forma lateral', 6], ['No hay luminaria sobre el puesto de trabajo', 7], ['Puesto de trabajo entre 2 luminarias en forma invertida', 8], ['Puesto de trabajo entre 2 luminarias, delante y detrás', 9], ['Luminaria delante del puesto en posicion invertida', 10], ['Luminaria detrás del puesto en posicion invertida', 11], ['Luminaria sobre el puesto desplazada hacia un lado', 12], ['Iluminacion general', 13]] },
  montaje: { t: 'Empotramiento', o: [['Sistema de luminarias empotradas en el techo', 1], ['Sistema de luminarias con pantalla a 90 grados', 2], ['Sistema de luminarias suspendida con pantalla a 90 grados', 3], ['Sistema de luminarias con tubos desnudos', 4], ['Sistema de luminarias suspendida, tubos desnudos', 5], ['Sistema de luminarias con pantalla mayor a 90 grados', 6], ['Sistema de luminarias suspendidas con pantalla mayor a 90 grados', 7], ['Sistema de luminarias empotradas en el techo con refractor opaco', 8], ['Sistema de luminarias empotradas en el techo con rejillas metalicas', 11], ['Dispositivos de iluminacion desnudos', 12], ['Reflector parabolico para lamparas de alta presion', 13], ['sin empotramiento', 0], ['sistema de luminaria con refractor opaco', 9], ['sistema de luminarias suspendidas con refractor opaco', 10]] },
  tipo: { t: 'Tipo de luminaria', o: [['Tubo T8 color blanco', 1], ['Tubo t8 color amarillo', 2], ['Tubo T12 40 vatios', 3], ['Tubo T12 75 vatios', 4], ['Tubo T5 64 vatios', 5], ['Lampara Metal Halide', 6], ['Lampara de Mercurio', 7], ['Lampara de sodio', 8], ['Lampara mixta', 9], ['Lampara Incandescente', 10], ['Lampara Compacta', 11], ['Luminaria LED', 12, 13]] },   // el dibujo del LED está guardado con otro número
  natural: { t: 'Luz natural', o: [['Influencia de luz natural por ventanas', 1], ['Influencia de luz natural, ventanas con persianas', 2], ['No hay influencia de luz natural', 3], ['Ventanales laterales en el techo', 4], ['Tejas transparentes en el techo', 5]] },
  estado: { t: 'Estado de luminaria', o: [['Luminarias en buen estado', 1], ['Luminaria en mal estado', 2], ['Lampara con un tubo malo', 3], ['Lampara con un tubo a media vida', 4], ['Lampara con los dos tubos deficientes', 5], ['sin Luminaria cerca al puesto de trabajo', 6]] },
  cond: ['Día', 'Noche'],
  paredes: [['Blanco', '#ffffff'], ['Beige', '#ead9b8'], ['Gris', '#a9b1b9'], ['Verde', '#6fae7c'], ['Azul', '#5d8fc4'], ['Amarillo', '#f2cf4a'], ['Ladrillo', '#b5603f'], ['Café', '#7a5339'], ['Negro', '#2a2d31']],
  oscuros: ['Café', 'Negro']
};

/* 2. CAUSAS: las del párrafo de conclusiones de la plantilla. RECOMENDACIONES: los párrafos de la plantilla.
      i = dónde está en la plantilla · mas = lo que la acompaña (imagen, viñetas) · c = extracto para la tabla · g = general, no depende de un punto */
window.CAUSAS = [
  { k: 'ubicacion', t: 'Ubicación de las luminarias', r: [360, 352, 354, 348] },
  { k: 'mal', t: 'Luminarias en mal estado', r: [382, 340] },
  { k: 'sinluz', t: 'No se cuenta con ingreso de luz natural', r: [348, 342] },
  { k: 'persianas', t: 'Ausencia de persianas para controlar el ingreso de luz', r: [344, 342] },
  { k: 'tipo', t: 'Tipo de luminarias no son las adecuadas', r: [338, 346] },
  { k: 'oscuras', t: 'Superficies oscuras', r: [380] },
  { k: 'sombra', t: 'Objetos ubicados que generan sombra sobre el puesto de trabajo', r: [348, 360] },
  { k: 'altura', t: 'Altura inadecuada', r: [356, 348] }
];
window.RECS = [
  { i: 338, c: 'Sustituir las luminarias actuales por dispositivos lineales con luminarias adecuadas y accesorios como reflectores que oculten la fuente luminosa.' },
  { i: 340, c: 'Sustituir los difusores de plástico envejecidos por el uso, para optimizar el flujo luminoso.' },
  { i: 342, c: 'Aprovechar al máximo la luz natural, evitando que los rayos lleguen directo a los ojos de las personas.' },
  { i: 344, c: 'Disponer las luminarias de tal manera que no haya reflexiones en la superficie de las mesas de trabajo y paneles brillantes.' },
  { i: 346, c: 'Utilizar luminarias de baja luminancia empotradas en el techo, en lo posible tipo LED, provistas de rejillas o difusores (actividades de oficina).' },
  { i: 348, c: 'Complementar el sistema de iluminación general con dispositivos de iluminación localizado.' },
  { i: 350, c: 'Utilizar luminarias con un componente indirecto de luz, para reducir la percepción de deslumbramiento.' },
  { i: 352, c: 'Implementar líneas de luminarias perpendiculares a los bancos de trabajo o máquinas.' },
  { i: 354, c: 'Implementar líneas de luminarias alternadas con difusor y paralelas a las filas de puestos de trabajo.' },
  { i: 356, mas: [358], c: 'Ubicar las luminarias a 7 metros de altura o más, con fotometrías para grandes alturas o tipo high bay (áreas de más de 7 metros).' },
  { i: 360, mas: [362], sin: 1, c: 'Ubicar la luminaria sobre el puesto de trabajo, en posición paralela al plano, no desplazada atrás, adelante ni a los lados.' },
  { i: 364, mas: [366, 367, 368, 369, 370], g: 1, c: 'Qué tener presente al implementar sistemas de iluminación.' },
  { i: 372, mas: [374, 375, 376], c: 'Implementar luminarias herméticas y programas de limpieza de luminarias (áreas con partículas suspendidas).' },
  { i: 378, g: 1, c: 'Esperar al menos 100 horas de operación antes de medir un sistema de iluminación nuevo.' },
  { i: 380, c: 'Disponer entornos con colores claros para pisos, techos y paredes.' },
  { i: 382, sin: 1, g: 1, c: 'Mantener vigente el programa de mantenimiento preventivo-correctivo, con reemplazo de tubos y luminarias en mal estado.' },
  { i: 384, mas: [386], g: 1, c: 'Identificación de posibles deslumbramientos o brillos.' },
  { i: 388, g: 1, c: 'Programa de pausas activas para relajar la visión.' }
];

/* 3. DATOS DE EJEMPLO, INVENTADOS PARA PROBAR. Los reales salen de Cora y de las listas de Conhintec. */
window.EJEMPLO = {
  gente: [
    { id: 'p1', n: 'Laura Restrepo Ejemplo', prof: 'Ingeniera en Seguridad y Salud en el Trabajo', lic: '0000000-A', flic: '2022-03-15', cargo: 'Higienista ocupacional', homologado: 1, alcance: 1, zona: 'Centro' },
    { id: 'p2', n: 'Andrés Molina Ejemplo', prof: 'Profesional en Seguridad y Salud en el Trabajo', lic: '0000000-B', flic: '2023-08-02', cargo: 'Higienista ocupacional', homologado: 1, alcance: 0, zona: 'Bogotá' },
    { id: 'p3', n: 'Camilo Torres Ejemplo', prof: 'Tecnólogo en Higiene y Seguridad Industrial', lic: '0000000-C', flic: '2024-01-20', cargo: 'Profesional de campo', homologado: 0, alcance: 1, zona: 'Centro' }
  ],
  coordinador: { id: 'c1', n: 'Coordinación Técnica Ejemplo', prof: 'Ingeniería, especialización en Higiene Ocupacional', lic: '0000000-D', flic: '2019-05-10', cargo: 'Coordinación técnica' },
  equipos: [
    { id: 'e1', marca: 'Extech', serial: 'EJ-407026-01', ci: 'CI-00001', zona: 'Centro', vence: '2027-06-30' },
    { id: 'e2', marca: 'Uni-T', serial: 'EJ-UT382-02', ci: 'CI-00002', zona: 'Centro', vence: '2026-10-15' },
    { id: 'e3', marca: 'Hagner', serial: 'EJ-EC1-03', ci: 'CI-00003', zona: 'Bogotá', vence: '2027-03-12' },
    { id: 'e4', marca: 'Extech', serial: 'EJ-407026-04', ci: 'CI-00004', zona: 'Bogotá', vence: '2027-09-01' },
    { id: 'e5', marca: 'Uni-T', serial: 'EJ-UT382-05', ci: 'CI-00005', zona: 'Bogotá', vence: '2026-08-20' }
  ],
  ordenes: [
    { id: 'o1', contapyme: '12001', oshso: 'OSHSO90001', oc: '20000001', contrato: '000000001', arl: 'ARL SURA', empresa: 'Manufacturas El Ejemplo S.A.S.', nit: '900000001-1', sede: 'Sede Principal', dir: 'Calle 10 # 20-30', tel: '604 000 0001', actividad: 'Confección de prendas de vestir', municipio: 'Medellín', depto: 'Antioquia', zona: 'Centro', ppr: 'Mariana Gómez Ejemplo', pprCargo: 'Profesional en Prevención de Riesgos', contacto: 'Diana López Ejemplo', contactoCargo: 'Coordinadora de SST', correo: 'sst@ejemplo.com', visita: '2026-12-30', entrega: '2027-01-14', pedidos: 20, homologado: 'p1' },
    { id: 'o2', contapyme: '12002', oshso: 'OSHSO90002', oc: '20000002', contrato: '000000001', arl: 'ARL SURA', empresa: 'Alimentos La Muestra S.A.', nit: '900000002-2', sede: 'Planta 2', dir: 'Carrera 50 # 8-15', tel: '601 000 0002', actividad: 'Elaboración de productos de panadería', municipio: 'Bogotá', depto: 'Bogotá D.C.', zona: 'Bogotá', ppr: 'Julián Rojas Ejemplo', pprCargo: 'Profesional en Prevención de Riesgos', contacto: 'Pablo Arias Ejemplo', contactoCargo: 'Jefe de planta', correo: 'planta@ejemplo.com', visita: '2027-01-05', entrega: '2027-01-20', pedidos: 8, homologado: 'p2' }
  ]
};
