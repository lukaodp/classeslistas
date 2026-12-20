/**
 * Clases Listas · Ciencias Naturales Colombia (6° a 9° grado)
 * Configuración de enlaces de pago (reemplaza por tus links de Hotmart / Wompi / PayU / MercadoPago):
 */
const CHECKOUT_LINKS = {
  basico: "https://pay.hotmart.com/G109070429F?off=zlx3tu79&checkoutMode=10",
  completo: "https://pay.hotmart.com/G109070429F?off=0t8d4kf4&checkoutMode=10"
};

/**
 * 6 Aulas de Muestra (previsualización completa)
 */
const SAMPLES = [
  {
    id: "04",
    code: "CIENCIAS · CLASE 04",
    title: "Masa, Volumen y Densidad",
    grade: "Grado 6°",
    dba: "MEN · DBA | GRADO 6°",
    cover: "./img/amostra/capa-04-densidad.jpg",
    slides: [
      { type: "img", src: "./img/amostra/capa-04-densidad.jpg", alt: "Portada Masa, Volumen y Densidad" },
      { type: "img", src: "./img/amostra/densidad/slide-02.jpg", alt: "Diapositiva 2: ¿Por qué algunos objetos flotan y otros se hunden?" },
      { type: "img", src: "./img/amostra/densidad/slide-03.jpg", alt: "Diapositiva 3: ¿Qué es la masa?" },
      { type: "img", src: "./img/amostra/densidad/slide-04.jpg", alt: "Diapositiva 4: ¿Qué es el volumen?" },
      { type: "img", src: "./img/amostra/densidad/slide-05.jpg", alt: "Diapositiva 5: La densidad relaciona masa y volumen" },
      { type: "img", src: "./img/amostra/densidad/slide-06.jpg", alt: "Diapositiva 6: Densidad y flotabilidad en el agua" },
      { type: "img", src: "./img/amostra/densidad/slide-07.jpg", alt: "Diapositiva 7: Ejemplo práctico en el laboratorio" },
      { type: "img", src: "./img/amostra/densidad/slide-08.jpg", alt: "Diapositiva 8: ¡Reto rápido para el salón!" },
      { type: "img", src: "./img/amostra/densidad/slide-09.jpg", alt: "Diapositiva 9: Unidades de la densidad" },
      { type: "img", src: "./img/amostra/densidad/slide-10.jpg", alt: "Diapositiva 10: Ejemplo resuelto" },
      { type: "img", src: "./img/amostra/densidad/slide-11.jpg", alt: "Diapositiva 11: Densidades de algunos materiales" },
      { type: "img", src: "./img/amostra/densidad/slide-12.jpg", alt: "Diapositiva 12: ¿Flota o se hunde?" },
      { type: "img", src: "./img/amostra/densidad/slide-13.jpg", alt: "Diapositiva 13: Experimento en casa: el huevo flotante" },
      { type: "img", src: "./img/amostra/densidad/slide-14.jpg", alt: "Diapositiva 14: Práctica: un objeto tiene masa de 60 g y volumen de 20 cm³. ¿Cuál es su densidad?" },
      { type: "img", src: "./img/amostra/densidad/slide-15.jpg", alt: "Diapositiva 15: Respuesta" },
      { type: "img", src: "./img/amostra/densidad/slide-16.jpg", alt: "Diapositiva 16: Resumen de la clase" }
    ]
  },
  {
    id: "18",
    code: "CIENCIAS · CLASE 18",
    title: "Generación y Distribución de Electricidad",
    grade: "Grado 8°",
    dba: "MEN · DBA | GRADO 8°",
    cover: "./img/amostra/capa-18-electricidad.jpg",
    slides: [
      { type: "img", src: "./img/amostra/electricidad/slide-01.jpg", alt: "Portada Generación y Distribución de Electricidad" },
      { type: "img", src: "./img/amostra/electricidad/slide-02.jpg", alt: "Diapositiva 2: ¿De dónde viene la electricidad?" },
      { type: "img", src: "./img/amostra/electricidad/slide-03.jpg", alt: "Diapositiva 3: ¿Qué vamos a aprender?" },
      { type: "img", src: "./img/amostra/electricidad/slide-04.jpg", alt: "Diapositiva 4: ¿Qué es la energía eléctrica?" },
      { type: "img", src: "./img/amostra/electricidad/slide-05.jpg", alt: "Diapositiva 5: El principio de la generación" },
      { type: "img", src: "./img/amostra/electricidad/slide-06.jpg", alt: "Diapositiva 6: Del combustible a la corriente" },
      { type: "img", src: "./img/amostra/electricidad/slide-07.jpg", alt: "Diapositiva 7: Fuentes de energía" },
      { type: "img", src: "./img/amostra/electricidad/slide-08.jpg", alt: "Diapositiva 8: Centrales hidroeléctricas" },
      { type: "img", src: "./img/amostra/electricidad/slide-09.jpg", alt: "Diapositiva 9: Energía solar y eólica" },
      { type: "img", src: "./img/amostra/electricidad/slide-10.jpg", alt: "Diapositiva 10: Cómo llega a tu casa" },
      { type: "img", src: "./img/amostra/electricidad/slide-11.jpg", alt: "Diapositiva 11: ¿Por qué se sube el voltaje?" },
      { type: "img", src: "./img/amostra/electricidad/slide-12.jpg", alt: "Diapositiva 12: Unidades eléctricas" },
      { type: "img", src: "./img/amostra/electricidad/slide-13.jpg", alt: "Diapositiva 13: Actividad: ahorra energía" },
      { type: "img", src: "./img/amostra/electricidad/slide-14.jpg", alt: "Diapositiva 14: ¿Qué dispositivo permite subir o bajar el voltaje?" },
      { type: "img", src: "./img/amostra/electricidad/slide-15.jpg", alt: "Diapositiva 15: Respuesta" },
      { type: "img", src: "./img/amostra/electricidad/slide-16.jpg", alt: "Diapositiva 16: Resumen de la clase" }
    ]
  },
  {
    id: "31",
    code: "CIENCIAS · CLASE 31",
    title: "Herencia, ADN y Genes",
    grade: "Grado 9°",
    dba: "MEN · DBA | GRADO 9°",
    cover: "./img/amostra/capa-31-adn.jpg",
    slides: [
      { type: "img", src: "./img/amostra/adn/slide-01.jpg", alt: "Portada Herencia, ADN y Genes" },
      { type: "img", src: "./img/amostra/adn/slide-02.jpg", alt: "Diapositiva 2: ¿Por qué te pareces a tu familia?" },
      { type: "img", src: "./img/amostra/adn/slide-03.jpg", alt: "Diapositiva 3: ¿Qué vamos a aprender?" },
      { type: "img", src: "./img/amostra/adn/slide-04.jpg", alt: "Diapositiva 4: ¿Qué es la herencia?" },
      { type: "img", src: "./img/amostra/adn/slide-05.jpg", alt: "Diapositiva 5: El ADN" },
      { type: "img", src: "./img/amostra/adn/slide-06.jpg", alt: "Diapositiva 6: Del ADN al cromosoma" },
      { type: "img", src: "./img/amostra/adn/slide-07.jpg", alt: "Diapositiva 7: ¿Dónde está el ADN?" },
      { type: "img", src: "./img/amostra/adn/slide-08.jpg", alt: "Diapositiva 8: Mendel, padre de la genética" },
      { type: "img", src: "./img/amostra/adn/slide-09.jpg", alt: "Diapositiva 9: Alelos dominantes y recesivos" },
      { type: "img", src: "./img/amostra/adn/slide-10.jpg", alt: "Diapositiva 10: Genotipo y fenotipo" },
      { type: "img", src: "./img/amostra/adn/slide-11.jpg", alt: "Diapositiva 11: Cuadro de Punnett: Aa × Aa" },
      { type: "img", src: "./img/amostra/adn/slide-12.jpg", alt: "Diapositiva 12: Cómo usar un cuadro de Punnett" },
      { type: "img", src: "./img/amostra/adn/slide-13.jpg", alt: "Diapositiva 13: Mutaciones y variabilidad" },
      { type: "img", src: "./img/amostra/adn/slide-14.jpg", alt: "Diapositiva 14: Si ambos padres son Aa, ¿qué probabilidad hay de un hijo aa?" },
      { type: "img", src: "./img/amostra/adn/slide-15.jpg", alt: "Diapositiva 15: Respuesta" },
      { type: "img", src: "./img/amostra/adn/slide-16.jpg", alt: "Diapositiva 16: Resumen de la clase" }
    ]
  },
  {
    id: "44",
    code: "CIENCIAS · CLASE 44",
    title: "Inmunidad y Vacunas",
    grade: "Grado 7°",
    dba: "MEN · DBA | GRADO 7°",
    cover: "./img/amostra/capa-44-inmunidad.jpg",
    slides: [
      { type: "img", src: "./img/amostra/inmunidad/slide-01.jpg", alt: "Portada Inmunidad y Vacunas" },
      { type: "img", src: "./img/amostra/inmunidad/slide-02.jpg", alt: "Diapositiva 2: ¿Por qué no nos enfermamos siempre?" },
      { type: "img", src: "./img/amostra/inmunidad/slide-03.jpg", alt: "Diapositiva 3: ¿Qué vamos a aprender?" },
      { type: "img", src: "./img/amostra/inmunidad/slide-04.jpg", alt: "Diapositiva 4: Los patógenos" },
      { type: "img", src: "./img/amostra/inmunidad/slide-05.jpg", alt: "Diapositiva 5: Barreras externas" },
      { type: "img", src: "./img/amostra/inmunidad/slide-06.jpg", alt: "Diapositiva 6: Los glóbulos blancos" },
      { type: "img", src: "./img/amostra/inmunidad/slide-07.jpg", alt: "Diapositiva 7: La respuesta inmune" },
      { type: "img", src: "./img/amostra/inmunidad/slide-08.jpg", alt: "Diapositiva 8: Antígenos y anticuerpos" },
      { type: "img", src: "./img/amostra/inmunidad/slide-09.jpg", alt: "Diapositiva 9: ¿Qué es una vacuna?" },
      { type: "img", src: "./img/amostra/inmunidad/slide-10.jpg", alt: "Diapositiva 10: Cómo actúa una vacuna" },
      { type: "img", src: "./img/amostra/inmunidad/slide-11.jpg", alt: "Diapositiva 11: Inmunidad natural y artificial" },
      { type: "img", src: "./img/amostra/inmunidad/slide-12.jpg", alt: "Diapositiva 12: Inmunidad de rebaño" },
      { type: "img", src: "./img/amostra/inmunidad/slide-13.jpg", alt: "Diapositiva 13: Algunas vacunas del esquema" },
      { type: "img", src: "./img/amostra/inmunidad/slide-14.jpg", alt: "Diapositiva 14: ¿Qué producen los linfocitos para neutralizar un patógeno?" },
      { type: "img", src: "./img/amostra/inmunidad/slide-15.jpg", alt: "Diapositiva 15: Respuesta" },
      { type: "img", src: "./img/amostra/inmunidad/slide-16.jpg", alt: "Diapositiva 16: Resumen de la clase" }
    ]
  },
  {
    id: "66",
    code: "CIENCIAS · CLASE 66",
    title: "Efecto Invernadero y Calentamiento Global",
    grade: "Grado 7°",
    dba: "MEN · DBA | GRADO 7°",
    cover: "./img/amostra/capa-66-efecto-invernadero.jpg",
    slides: [
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-01.jpg", alt: "Portada Efecto Invernadero y Calentamiento Global" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-02.jpg", alt: "Diapositiva 2: ¿Por qué se calienta la Tierra?" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-03.jpg", alt: "Diapositiva 3: ¿Qué vamos a aprender?" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-04.jpg", alt: "Diapositiva 4: La atmósfera" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-05.jpg", alt: "Diapositiva 5: Cómo funciona el efecto invernadero" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-06.jpg", alt: "Diapositiva 6: Gases de efecto invernadero" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-07.jpg", alt: "Diapositiva 7: Efecto natural e intensificado" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-08.jpg", alt: "Diapositiva 8: Causas humanas" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-09.jpg", alt: "Diapositiva 9: El calentamiento global" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-10.jpg", alt: "Diapositiva 10: Consecuencias" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-11.jpg", alt: "Diapositiva 11: Impacto en Colombia" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-12.jpg", alt: "Diapositiva 12: ¿Qué podemos hacer?" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-13.jpg", alt: "Diapositiva 13: Actividad: tu huella" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-14.jpg", alt: "Diapositiva 14: ¿Cuál es el principal gas de efecto invernadero emitido por la actividad humana?" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-15.jpg", alt: "Diapositiva 15: Respuesta" },
      { type: "img", src: "./img/amostra/efecto-invernadero/slide-16.jpg", alt: "Diapositiva 16: Resumen de la clase" }
    ]
  },
  {
    id: "71",
    code: "CIENCIAS · CLASE 71",
    title: "Sistema Solar",
    grade: "Grado 9°",
    dba: "MEN · DBA | GRADO 9°",
    cover: "./img/amostra/capa-71-sistema-solar.jpg",
    slides: [
      { type: "img", src: "./img/amostra/sistema-solar/slide-01.jpg", alt: "Portada El Sistema Solar" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-02.jpg", alt: "Diapositiva 2: Nuestro lugar en el universo" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-03.jpg", alt: "Diapositiva 3: ¿Qué vamos a aprender?" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-04.jpg", alt: "Diapositiva 4: El Sol" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-05.jpg", alt: "Diapositiva 5: Planetas rocosos y gigantes" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-06.jpg", alt: "Diapositiva 6: Los planetas en orden" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-07.jpg", alt: "Diapositiva 7: Mercurio y Venus" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-08.jpg", alt: "Diapositiva 8: La Tierra y Marte" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-09.jpg", alt: "Diapositiva 9: Los gigantes" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-10.jpg", alt: "Diapositiva 10: Otros cuerpos celestes" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-11.jpg", alt: "Diapositiva 11: Movimientos de la Tierra" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-12.jpg", alt: "Diapositiva 12: Las fases de la Luna" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-13.jpg", alt: "Diapositiva 13: Actividad: sistema solar a escala" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-14.jpg", alt: "Diapositiva 14: ¿Cuál es el planeta más grande del Sistema Solar?" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-15.jpg", alt: "Diapositiva 15: Respuesta" },
      { type: "img", src: "./img/amostra/sistema-solar/slide-16.jpg", alt: "Diapositiva 16: Resumen de la clase" }
    ]
  }
];

/**
 * 75 Clases organizadas por grado (Colombia - MEN / DBA)
 */
const CURRICULUM = [
  {
    id: "6",
    label: "6° grado (22 clases)",
    axis: "6° grado · Materia y mezclas, seres vivos, cuerpo humano, Tierra y Sol",
    lessons: [
      { num: "04", title: "Masa, Volumen y Densidad", theme: "materia", sampleId: "04" },
      { num: "07", title: "Sustancias Puras y Mezclas", theme: "materia" },
      { num: "08", title: "Métodos de Separación de Mezclas", theme: "materia" },
      { num: "09", title: "Transformaciones Físicas y Químicas", theme: "materia" },
      { num: "11", title: "Materiales Sintéticos y Microplásticos", theme: "materia" },
      { num: "12", title: "Medicamentos y Biotecnología", theme: "salud" },
      { num: "26", title: "Seres Vivos y Células", theme: "biologia" },
      { num: "27", title: "Niveles de Organización de los Seres Vivos", theme: "biologia" },
      { num: "28", title: "Microorganismos y Virus", theme: "biologia" },
      { num: "34", title: "Alimentación, Digestión y Etiquetas", theme: "salud" },
      { num: "35", title: "Respiración y Circulación", theme: "salud" },
      { num: "36", title: "Excreción y Sistema Urinario", theme: "salud" },
      { num: "37", title: "Sistema Nervioso y Sentidos", theme: "salud" },
      { num: "38", title: "Visión y Lentes", theme: "salud" },
      { num: "39", title: "Huesos, Músculos y Movimiento", theme: "salud" },
      { num: "40", title: "Sustancias Psicoactivas y Prevención", theme: "salud" },
      { num: "41", title: "Pubertad y Reproducción Humana", theme: "salud" },
      { num: "56", title: "Planeta Tierra: Forma, Estructura y Evidencias", theme: "tierra" },
      { num: "57", title: "Rocas y Minerales: Formación y Transformaciones", theme: "tierra" },
      { num: "58", title: "Fósiles y Tiempo Geológico", theme: "tierra" },
      { num: "62", title: "Atmósfera y Composición del Aire", theme: "tierra" },
      { num: "68", title: "Tierra y Sol: Movimientos y Sombras", theme: "espacio" }
    ]
  },
  {
    id: "7",
    label: "7° grado (20 clases)",
    axis: "7° grado · Máquinas y calor, salud, ecología, Tierra y clima",
    lessons: [
      { num: "03", title: "Tecnología e Inteligencia Artificial", theme: "energia" },
      { num: "13", title: "Máquinas Simples", theme: "energia" },
      { num: "14", title: "Calor, Temperatura y Equilibrio Térmico", theme: "energia" },
      { num: "15", title: "Propagación del Calor", theme: "energia" },
      { num: "16", title: "Combustibles y Máquinas Térmicas", theme: "energia" },
      { num: "30", title: "Animales: Reproducción y Adaptaciones", theme: "biologia" },
      { num: "44", title: "Inmunidad y Vacunas", theme: "salud", sampleId: "44" },
      { num: "45", title: "Enfermedades Transmisibles y Dengue", theme: "salud" },
      { num: "46", title: "Salud Pública y Saneamiento Básico", theme: "salud" },
      { num: "47", title: "Ecosistemas y Relaciones Ecológicas", theme: "biologia" },
      { num: "48", title: "Cadenas y Redes Tróficas", theme: "biologia" },
      { num: "50", title: "Ecosistemas y Biomas de Colombia: Páramos, Selvas y Costas", theme: "tierra" },
      { num: "51", title: "Biodiversidad, Extinción y Especies Invasoras", theme: "biologia" },
      { num: "53", title: "Contaminación: Impactos en Agua, Suelo y Aire", theme: "tierra" },
      { num: "55", title: "Gestión del Riesgo: Inundaciones, Sequías e Incendios", theme: "tierra" },
      { num: "59", title: "Suelo: Formación, Usos y Conservación", theme: "tierra" },
      { num: "60", title: "Placas Tectónicas y Deriva Continental", theme: "tierra" },
      { num: "61", title: "Volcanes, Sismos y Tsunamis", theme: "tierra" },
      { num: "63", title: "Capa de Ozono y Radiación Ultravioleta", theme: "tierra" },
      { num: "66", title: "Efecto Invernadero y Calentamiento Global", theme: "tierra", sampleId: "66" }
    ]
  },
  {
    id: "8",
    label: "8° grado (12 clases)",
    axis: "8° grado · Energía y electricidad, reproducción, clima, estaciones y Luna",
    lessons: [
      { num: "17", title: "Fuentes y Transformaciones de Energía", theme: "energia" },
      { num: "18", title: "Generación y Distribución de Electricidad", theme: "energia", sampleId: "18" },
      { num: "19", title: "Circuitos Eléctricos y Seguridad", theme: "energia" },
      { num: "20", title: "Potencia, Consumo y Eficiencia Energética", theme: "energia" },
      { num: "29", title: "Plantas: Fotosíntesis y Reproducción", theme: "biologia" },
      { num: "42", title: "Sexualidad, Anticoncepción y Responsabilidad", theme: "salud" },
      { num: "43", title: "Infecciones de Transmisión Sexual", theme: "salud" },
      { num: "64", title: "Tiempo Atmosférico, Clima y Pronóstico", theme: "tierra" },
      { num: "65", title: "Circulación Atmosférica y Oceánica", theme: "tierra" },
      { num: "67", title: "Cambio Climático: Mitigación y Adaptación", theme: "tierra" },
      { num: "69", title: "Estaciones del Año e Inclinación de la Tierra", theme: "espacio" },
      { num: "70", title: "La Luna, Fases y Eclipses", theme: "espacio" }
    ]
  },
  {
    id: "9",
    label: "9° grado (18 clases)",
    axis: "9° grado · Átomos y reacciones, luz y ondas, genética, evolución y universo",
    lessons: [
      { num: "05", title: "Estados de la Materia y Cambios de Estado", theme: "materia" },
      { num: "06", title: "Átomos, Elementos y Moléculas", theme: "materia" },
      { num: "10", title: "Reacciones Químicas, Masa y Proporciones", theme: "materia" },
      { num: "21", title: "Luz, Óptica y Colores", theme: "energia" },
      { num: "22", title: "Sonido, Ondas y Audición", theme: "energia" },
      { num: "23", title: "Transmisión de Imagen y Sonido", theme: "energia" },
      { num: "24", title: "Radiaciones Electromagnéticas", theme: "energia" },
      { num: "25", title: "Ciencia y Tecnología en la Medicina", theme: "salud" },
      { num: "31", title: "Herencia, ADN y Genes", theme: "biologia", sampleId: "31" },
      { num: "32", title: "Genética de Mendel", theme: "biologia" },
      { num: "33", title: "Evolución: Lamarck, Darwin y Selección Natural", theme: "biologia" },
      { num: "52", title: "Áreas Protegidas: Parques Nacionales y Comunidades", theme: "tierra" },
      { num: "54", title: "Residuos, Reciclaje y Consumo Responsable", theme: "tierra" },
      { num: "71", title: "Sistema Solar", theme: "espacio", sampleId: "71" },
      { num: "72", title: "Universo y Escalas Astronómicas", theme: "espacio" },
      { num: "73", title: "El Sol y la Evolución de las Estrellas", theme: "espacio" },
      { num: "74", title: "Astronomía, Culturas y Calendarios", theme: "espacio" },
      { num: "75", title: "Exploración Espacial y Vida Fuera de la Tierra", theme: "espacio" }
    ]
  },
  {
    id: "todos",
    label: "Todos (3 clases)",
    axis: "Todos los grados · Base científica y agua en la naturaleza",
    lessons: [
      { num: "01", title: "Investigación y Método Científico", theme: "materia" },
      { num: "02", title: "Ciencia, Evidencia y Desinformación", theme: "materia" },
      { num: "49", title: "El Agua en la Naturaleza: Ciclo, Cuencas y Disponibilidad", theme: "tierra" }
    ]
  }
];

const THEME_BACKDROPS = {
  materia: "./img/fundos/bg-materia.jpg",
  energia: "./img/fundos/bg-energia.png",
  biologia: "./img/fundos/bg-biologia.png",
  salud: "./img/fundos/bg-salud.png",
  tierra: "./img/fundos/bg-tierra.png",
  espacio: "./img/fundos/bg-espacio.png"
};

const SAMPLE_COVERS = Object.fromEntries(SAMPLES.map((s) => [s.id, s.cover]));

const BONUSES = [
  {
    kicker: "BONO 1",
    title: "Banco de Preguntas de Ciencias",
    desc: "Más de 300 preguntas con clave de respuestas y solución comentada para repasar y evaluar",
    img: "./img/bonus-banco-preguntas.jpg"
  },
  {
    kicker: "BONO 2",
    title: "Evaluaciones por Período de Ciencias",
    desc: "Evaluaciones de 6° a 9° grado, organizadas por período académico y con hoja de respuestas",
    img: "./img/bonus-evaluaciones.jpg"
  },
  {
    kicker: "BONO 3",
    title: "Planes de Clase Rápidos",
    desc: "Guías con objetivo, materiales y pasos para apoyar la preparación de tus clases",
    img: "./img/bonus-planes-clase.png"
  }
];

const TESTIMONIALS = Array.from({ length: 12 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  const ext = num === "01" || num === "07" ? "jpg" : "png";
  return {
    src: `./img/depoimentos/dep-${num}.${ext}`,
    alt: `Testimonio ilustrativo ${idx + 1} de docente colombiano sobre Clases Listas`
  };
});

const FAQS = [
  {
    q: "¿Para quién son estas clases?",
    a: "Para docentes de Ciencias Naturales de Educación Básica Secundaria en Colombia, de 6° a 9° grado."
  },
  {
    q: "¿Cuántas clases incluye el kit?",
    a: "Son 75 clases independientes, organizadas por tema y por grado de referencia según los DBA y Estándares del MEN."
  },
  {
    q: "¿Debo seguir una secuencia fija?",
    a: "No. Cada clase funciona de manera independiente. Elige los temas que mejor se adapten al plan de área de tu colegio."
  },
  {
    q: "¿Qué contenidos están incluidos?",
    a: "Investigación científica, materia y transformaciones, energía y fenómenos físicos, vida y evolución, cuerpo humano y salud, ecología y biomas de Colombia, Tierra, clima y astronomía."
  },
  {
    q: "¿Las clases están alineadas con los DBA del MEN?",
    a: "Sí. Las clases fueron estructuradas tomando como referencia los Estándares Básicos de Competencias y los Derechos Básicos de Aprendizaje (DBA) de Ciencias Naturales del Ministerio de Educación Nacional, permitiendo adaptarlas fácilmente al PEI de cada institución."
  },
  {
    q: "¿Las imágenes de la previa son toda la clase?",
    a: "Las 6 muestras representan clases completas y estructuradas para que conozcas el estilo visual, el nivel pedagógico y el diseño oscuro que siguen todas las 75 clases del kit."
  },
  {
    q: "¿Cómo están organizadas las clases?",
    a: "Por grado de referencia (6°, 7°, 8°, 9° y transversales). Como cada clase es independiente, puedes usar cualquiera en otro grado según el ritmo de tu grupo."
  },
  {
    q: "¿El contenido es generado por IA?",
    a: "No. El material es creado por un equipo de especialistas y diseñadores, con revisión pedagógica completa."
  },
  {
    q: "¿Qué incluye el Kit Básico?",
    a: "Las 75 clases de Ciencias Naturales listas para proyectar o imprimir en formato PDF."
  },
  {
    q: "¿Qué incluye el Kit Completo?",
    a: "Las mismas 75 clases en PDF y PowerPoint (.PPTX) 100% editable, más el banco con más de 300 preguntas, las evaluaciones por período y los planes de clase rápidos."
  },
  {
    q: "¿Puedo adaptar el contenido para mi grupo?",
    a: "Sí. Con el Kit Completo recibes los archivos en PowerPoint para modificar textos, imágenes, ejemplos de tu región y el orden de las diapositivas."
  },
  {
    q: "¿Qué bonos acompañan al Kit Completo?",
    a: "El Banco de Preguntas de Ciencias (300+), las Evaluaciones por Período (6° a 9°) con hoja de respuestas y los Planes de Clase Rápidos."
  },
  {
    q: "¿Cuál es la diferencia entre los kits?",
    a: "El Kit Básico incluye las 75 clases en PDF por $29.900 COP. El Kit Completo incluye las clases en PDF y PowerPoint editable más los 3 bonos por $59.900 COP."
  },
  {
    q: "¿Cómo recibo el material?",
    a: "Inmediatamente después de confirmarse el pago, el enlace de acceso llega al correo electrónico que usaste en la compra."
  },
  {
    q: "¿Es una suscripción o mensualidad?",
    a: "No. Es un pago único con acceso de por vida y sin cobros recurrentes."
  },
  {
    q: "¿Y si el material no me sirve?",
    a: "Cuentas con 7 días de garantía para solicitar el reembolso completo."
  }
];

/* ---- DOM References ---- */
const samplesGrid = document.getElementById("samplesGrid");
const gradeTabs = document.getElementById("gradeTabs");
const axisCaption = document.getElementById("axisCaption");
const lessonsGrid = document.getElementById("lessonsGrid");
const marqueeTrack = document.getElementById("marqueeTrack");
const marqueeWrap = document.getElementById("marqueeWrap");
const bonusesGrid = document.getElementById("bonusesGrid");
const faqList = document.getElementById("faqList");

const pricingGate = document.getElementById("pricingGate");
const pricingUnlocked = document.getElementById("pricingUnlocked");
const openFirstSampleBtn = document.getElementById("openFirstSampleBtn");

const sampleModal = document.getElementById("sampleModal");
const sampleModalTitle = document.getElementById("sampleModalTitle");
const sampleModalMeta = document.getElementById("sampleModalMeta");
const sampleSlidesBody = document.getElementById("sampleSlidesBody");
const sampleModalPlanBtn = document.getElementById("sampleModalPlanBtn");

const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCounter = document.getElementById("lightboxCounter");
const openLightboxBtn = document.getElementById("openLightboxBtn");
const prevDepBtn = document.getElementById("prevDepBtn");
const nextDepBtn = document.getElementById("nextDepBtn");

let activeGrade = "6";
let currentDepIdx = 0;

/* ---- Render Sample Cards ---- */
function renderSamples() {
  samplesGrid.innerHTML = SAMPLES.map(
    (s) => `
    <article class="sample-card">
      <div class="sample-thumb" data-open-sample="${s.id}" role="button" tabindex="0" aria-label="Abrir muestra ${s.title}">
        <img src="${s.cover}" alt="Portada de la clase ${s.title}" loading="lazy" />
        <span class="sample-badge">${s.grade}</span>
      </div>
      <div class="sample-body">
        <div class="sample-meta">${s.code}</div>
        <h3 class="sample-title">${s.title}</h3>
        <div class="sample-actions">
          <button class="btn-sample" type="button" data-open-sample="${s.id}">Ver muestra</button>
          <a class="btn-unlock-mini" href="#planes" data-unlock-scroll>Desbloquear material completo</a>
        </div>
      </div>
    </article>`
  ).join("");
}

/* ---- Render Curriculum Tabs & Grid ---- */
function renderTabs() {
  gradeTabs.innerHTML = CURRICULUM.map(
    (g) => `
    <button class="tab-btn" type="button" role="tab" aria-pressed="${g.id === activeGrade}" data-grade="${g.id}">
      ${g.label}
    </button>`
  ).join("");
}

function renderLessons() {
  const group = CURRICULUM.find((g) => g.id === activeGrade) || CURRICULUM[0];
  axisCaption.textContent = group.axis;

  const lockIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;

  lessonsGrid.innerHTML = group.lessons
    .map((l) => {
      const isSample = Boolean(l.sampleId);
      const coverHtml = isSample
        ? `<img src="${SAMPLE_COVERS[l.sampleId]}" alt="Portada muestra ${l.title}" loading="lazy" />`
        : `<img class="lesson-cover-bg" src="${THEME_BACKDROPS[l.theme]}" alt="" loading="lazy" />
           <div class="lesson-cover-overlay">
             <span class="cover-kicker">— CIENCIAS NATURALES</span>
             <span class="cover-title">${l.title}</span>
             <span class="cover-foot">MEN · DBA | ${group.id === "todos" ? "6° A 9°" : `GRADO ${group.id}°`}</span>
           </div>`;

      return `
      <article class="lesson-card ${isSample ? "sample" : "locked"}" ${
        isSample ? `data-open-sample="${l.sampleId}"` : `data-locked-lesson="1"`
      } tabindex="0" role="button" aria-label="Clase ${l.num}: ${l.title}">
        <div class="lesson-cover">
          ${coverHtml}
          ${
            isSample
              ? `<span class="badge-sample-pill">MUESTRA</span>`
              : `<span class="badge-lock" title="Incluida en el kit">${lockIcon}</span>`
          }
        </div>
        <div class="lesson-info">
          <span class="lesson-code">${isSample ? "Muestra · " : ""}CLASE ${l.num}</span>
          <span class="lesson-name">${l.title}</span>
        </div>
      </article>`;
    })
    .join("");
}

/* ---- Render Testimonials Marquee ---- */
function renderTestimonials() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];
  marqueeTrack.innerHTML = doubled
    .map(
      (t, i) => `
      <button class="dep-card" type="button" data-dep-idx="${i % TESTIMONIALS.length}" aria-label="Ampliar testimonio ${(i % TESTIMONIALS.length) + 1}">
        <img src="${t.src}" alt="${t.alt}" loading="lazy" />
      </button>`
    )
    .join("");
}

/* ---- Render Bonuses ---- */
function renderBonuses() {
  const lockIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
  bonusesGrid.innerHTML = BONUSES.map(
    (b) => `
    <article class="bonus-card">
      <div class="bonus-thumb">
        <img src="${b.img}" alt="${b.title}" loading="lazy" />
        <span class="bonus-lock" aria-hidden="true">${lockIcon}</span>
      </div>
      <div class="bonus-body">
        <div class="bonus-kicker">${b.kicker}</div>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
        <span class="bonus-locked-note">· contenido incluido en el Kit Completo</span>
      </div>
    </article>`
  ).join("");
}

/* ---- Render FAQ ---- */
function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (f) => `
    <details class="faq-item">
      <summary>${f.q}</summary>
      <div class="faq-answer">${f.a}</div>
    </details>`
  ).join("");
}

/* ---- Unlock Pricing & Modals ---- */
function unlockPlans() {
  if (pricingUnlocked.hidden) {
    pricingGate.hidden = true;
    pricingUnlocked.hidden = false;
  }
}

function openSampleModal(sampleId) {
  const sample = SAMPLES.find((s) => s.id === sampleId) || SAMPLES[0];
  unlockPlans();

  sampleModalTitle.textContent = `${sample.code} — ${sample.title}`;
  sampleModalMeta.textContent = `${sample.dba} · Presentación editable .PPTX + PDF`;

  sampleSlidesBody.innerHTML = sample.slides
    .map((sl, i) => {
      if (sl.type === "img") {
        return `
        <div class="slide-item">
          <img src="${sl.src}" alt="${sl.alt || `Diapositiva ${i + 1}`}" />
        </div>`;
      }
      return `
      <div class="slide-item">
        <div class="html-slide">
          <div class="html-slide-top">
            <span>${sl.kicker}</span>
            <span>${sample.grade}</span>
          </div>
          <div class="html-slide-main">
            <h4>${sl.title}</h4>
            <div class="html-slide-cards">
              ${sl.cards
                .map(
                  (c) => `
                <div class="html-slide-card">
                  <strong>${c.h}</strong>
                  <p>${c.p}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="html-slide-foot">
            <span>${sl.foot}</span>
            <span>Diapositiva ${String(i + 1).padStart(2, "0")} / ${String(sample.slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>`;
    })
    .join("");

  sampleModal.showModal();
  sampleSlidesBody.scrollTop = 0;
}

function openLightbox(idx) {
  currentDepIdx = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
  const item = TESTIMONIALS[currentDepIdx];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCounter.textContent = `${currentDepIdx + 1} / ${TESTIMONIALS.length}`;
  marqueeWrap.classList.add("paused");
  if (!lightboxModal.open) lightboxModal.showModal();
}

/* ---- Event Wiring ---- */
document.addEventListener("click", (e) => {
  const sampleTrigger = e.target.closest("[data-open-sample]");
  if (sampleTrigger) {
    openSampleModal(sampleTrigger.getAttribute("data-open-sample"));
    return;
  }

  const gradeBtn = e.target.closest("[data-grade]");
  if (gradeBtn) {
    activeGrade = gradeBtn.getAttribute("data-grade");
    renderTabs();
    renderLessons();
    return;
  }

  const lockedCard = e.target.closest("[data-locked-lesson]");
  if (lockedCard) {
    unlockPlans();
    document.getElementById("planes").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const unlockLink = e.target.closest("[data-unlock-scroll]");
  if (unlockLink) {
    unlockPlans();
  }

  const depBtn = e.target.closest("[data-dep-idx]");
  if (depBtn) {
    openLightbox(Number(depBtn.getAttribute("data-dep-idx")));
    return;
  }

  const closeBtn = e.target.closest("[data-close-modal]");
  if (closeBtn) {
    const dlg = document.getElementById(closeBtn.getAttribute("data-close-modal"));
    if (dlg) dlg.close();
  }
});

openFirstSampleBtn.addEventListener("click", () => openSampleModal("04"));

sampleModalPlanBtn.addEventListener("click", () => {
  sampleModal.close();
});

openLightboxBtn.addEventListener("click", () => openLightbox(0));
prevDepBtn.addEventListener("click", () => openLightbox(currentDepIdx - 1));
nextDepBtn.addEventListener("click", () => openLightbox(currentDepIdx + 1));

lightboxModal.addEventListener("close", () => {
  marqueeWrap.classList.remove("paused");
});

[sampleModal, lightboxModal].forEach((dlg) => {
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
});

/* ---- Init ---- */
document.getElementById("seal50Img").src = "./img/selo-50off.png";
document.getElementById("sealGuaranteeImg").src = "./img/selo-garantia.png";
document.getElementById("checkoutBasico").href = CHECKOUT_LINKS.basico;
document.getElementById("checkoutCompleto").href = CHECKOUT_LINKS.completo;

renderSamples();
renderTabs();
renderLessons();
renderTestimonials();
renderBonuses();
renderFaqs();
