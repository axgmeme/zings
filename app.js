const SECTORS = {todo:"Todo", jazz:"Jazz", flamenco:"Flamenco", rock:"Rock", clasico:"Clásico", teatro:"Teatro", cine:"Cine", exposiciones:"Exposiciones", museos:"Museos", independiente:"Independiente", ocio:"Ocio"};

const PLACES = [
  {s:"jazz", n:"Café Central", b:"Barrio de las Letras", a:"C/ Santa Catalina, 10 (Ateneo de Madrid)", m:"Antón Martín (L1), Sevilla (L2)", i:"Club histórico desde 1982. Desde abril de 2026 en el Ateneo."},
  {s:"jazz", n:"Clamores", b:"Chamberí", a:"C/ Alburquerque, 14", m:"Bilbao (L1, L4), Quevedo (L2)", i:"Jazz, soul, funk y blues casi a diario."},
  {s:"jazz flamenco", n:"Café Berlín", b:"Centro", a:"Costanilla de los Ángeles, 20", m:"Callao (L3, L5), Ópera (L2, L5)", i:"Unos 500 conciertos al año. Jazz y flamenco."},
  {s:"jazz", n:"El Despertar", b:"Lavapiés", a:"C/ Torrecilla del Leal, 18", m:"Antón Martín (L1), Lavapiés (L3)", i:"Café de jazz con tríos y cuartetos cada semana."},
  {s:"jazz", n:"Bogui Jazz", b:"Chueca", a:"C/ Barquillo", m:"", i:"Programación cuidada nacional e internacional."},
  {s:"jazz", n:"MOE", b:"Chamartín", a:"C/ Alberto Alcocer, 32", m:"Colombia (L8, L9), Cuzco (L10)", i:"Club desde 1999. Jazz, funk, blues y jams semanales."},
  {s:"jazz independiente", n:"Intruso Bar", b:"Chueca", a:"C/ Augusto Figueroa, 3", m:"Chueca (L5)", i:"Club con conciertos y jams de blues, funk y soul entre semana."},
  {s:"jazz", n:"Sala Villanos", b:"Embajadores", a:"C/ Bernardino Obregón, 18", m:"Embajadores (L3, L5)", i:"Antigua sala Caracol. Sede del ciclo Villanos del Jazz."},
  {s:"jazz independiente", n:"Jazzville Café", b:"Retiro", a:"C/ Jesús Aprendiz, 19", m:"Conde de Casal (L6), Sainz de Baranda (L6, L9)", i:"Música en directo, canción de autor y micro abierto los miércoles."},
  {s:"jazz", n:"Recoletos Jazz", b:"Salamanca", a:"C/ de Recoletos, 18", m:"", i:"Club de jazz en el hotel AC Recoletos, con jams y piano bar."},
  {s:"clasico", n:"Auditorio Nacional de Música", b:"Chamartín", a:"C/ Príncipe de Vergara, 146", m:"Cruz del Rayo (L9)", i:"Casa de la Orquesta Nacional: sinfónica, cámara y ciclos de música clásica."},
  {s:"clasico", n:"Teatro Real", b:"Austrias", a:"Plaza de Isabel II", m:"Ópera (L2, L5, R)", i:"Ópera, ballet y conciertos líricos."},
  {s:"clasico", n:"Teatro Monumental", b:"Embajadores", a:"C/ Atocha, 65", m:"Antón Martín (L1)", i:"Sede de la Orquesta y Coro RTVE."},
  {s:"clasico", n:"Teatro de la Zarzuela", b:"Barrio de las Letras", a:"C/ Jovellanos, 4", m:"Banco de España (L2), Sevilla (L2)", i:"Zarzuela, lírica española y recitales."},
  {s:"teatro", n:"Teatro Español", b:"Barrio de las Letras", a:"C/ del Príncipe, 25", m:"Sol (L1, L2, L3), Antón Martín (L1)", i:"Teatro municipal en la plaza de Santa Ana."},
  {s:"teatro", n:"Naves del Español", b:"Arganzuela", a:"Matadero, Paseo de la Chopera, 14", m:"Legazpi (L3, L6)", i:"Escena contemporánea en Matadero."},
  {s:"teatro", n:"Teatro Fernán Gómez", b:"Salamanca", a:"Plaza de Colón, 4", m:"Colón (L4), Serrano (L4)", i:"Teatro, danza y sede principal de JAZZMADRID."},
  {s:"teatro", n:"Teatro de la Abadía", b:"Chamberí", a:"C/ Fernández de los Ríos, 42", m:"Quevedo (L2), Canal (L2, L7)", i:"Teatro de texto y repertorio."},
  {s:"teatro", n:"Cuarta Pared", b:"Arganzuela", a:"C/ Ercilla, 17", m:"Embajadores (L3)", i:"Sala de teatro alternativo y nueva dramaturgia."},
  {s:"independiente", n:"La Casa Encendida", b:"Lavapiés", a:"Ronda de Valencia, 2", m:"Embajadores (L3)", i:"Centro cultural: conciertos, cine, exposiciones y azotea."},
  {s:"independiente", n:"Conde Duque", b:"Malasaña", a:"C/ Conde Duque, 9-11", m:"San Bernardo (L2, L4), Noviciado (L2)", i:"Centro de cultura contemporánea."},
  {s:"independiente", n:"Café La Palma", b:"Malasaña", a:"C/ La Palma, 62", m:"Noviciado (L2), San Bernardo (L2, L4)", i:"Conciertos pequeños de indie y canción de autor."},
  {s:"independiente", n:"Sala El Sol", b:"Centro", a:"C/ Jardines, 3", m:"Gran Vía (L1, L5)", i:"Templo del indie y de los grupos emergentes."},
  {s:"independiente", n:"Galileo Galilei", b:"Chamberí", a:"C/ Galileo, 100", m:"Islas Filipinas (L7)", i:"Sala de conciertos y humor con mucha solera."},
  {s:"ocio", n:"Círculo de Bellas Artes", b:"Centro", a:"C/ Alcalá, 42", m:"Banco de España (L2), Sevilla (L2)", i:"Exposiciones, cine y azotea con vistas."},
  {s:"ocio", n:"Big Mama Ballroom", b:"Arganzuela", a:"C/ Bernardino Obregón, 3", m:"Embajadores (L3, L5)", i:"Swing y blues con baile y música en directo."},
  {s:"ocio", n:"Tempo", b:"Chueca", a:"C/ Augusto Figueroa, 3", m:"Chueca (L5)", i:"Café de día, club de noche con directos y DJ."},
  {s:"ocio", n:"Matadero Madrid", b:"Arganzuela", a:"Paseo de la Chopera, 14", m:"Legazpi (L3, L6)", i:"Antiguo matadero convertido en centro cultural."},
  {s:"independiente rock", n:"Moby Dick Club", b:"Tetuán", a:"Av. de Brasil, 5", m:"Santiago Bernabéu (L10), Cuzco (L10)", i:"Sala de conciertos de rock, pop e indie."},
  {s:"independiente", n:"Siroco", b:"Malasaña", a:"C/ San Dimas, 3", m:"San Bernardo (L2, L4), Noviciado (L2, L3, L10)", i:"Club pequeño con conciertos y sesiones."},
  {s:"independiente rock", n:"Wurlitzer Ballroom", b:"Centro", a:"C/ de las Tres Cruces, 12", m:"Callao (L3, L5), Gran Vía (L1, L5)", i:"Garaje, rock and roll y conciertos casi a diario."},
  {s:"independiente rock", n:"La Riviera", b:"Arganzuela", a:"Paseo Bajo de la Virgen del Puerto, s/n", m:"Príncipe Pío (L6, L10, R), Puerta del Ángel (L6)", i:"Sala grande junto al río para giras nacionales e internacionales."},
  {s:"rock", n:"Revi Live", b:"Vicálvaro", a:"C/ Los Cavilas, 4", m:"", i:"Sala de metal y rock duro con conciertos casi cada semana."},
  {s:"rock", n:"Sala Wagon", b:"Chamartín", a:"Estación de Chamartín, planta ático", m:"", i:"Sala de conciertos de rock y metal."},
  {s:"rock", n:"Sala Rockville", b:"Tetuán", a:"Av. de Brasil, 3", m:"Santiago Bernabéu (L10)", i:"Sala pequeña de rock, metal y stoner."},
  {s:"rock", n:"Revi Space", b:"", a:"", m:"", i:"Sala pequeña de metal y bandas emergentes."},
  {s:"rock", n:"Sala Mon Live", b:"Chamberí", a:"C/ Hilarión Eslava, 36", m:"Moncloa (L3, L6), Islas Filipinas (L7)", i:"Sala de conciertos de metal y rock internacional."},
  {s:"ocio", n:"The Bassement", b:"Chamberí", a:"C/ de Galileo, 26", m:"", i:"Club de techno y house con DJ internacionales."},
  {s:"ocio", n:"Mondo Disko", b:"Sol", a:"C/ de Alcalá, 20", m:"", i:"Club de electrónica en la sala Club Cocó."},
  {s:"ocio", n:"Lula Club", b:"Gran Vía", a:"Gran Vía, 54", m:"", i:"Club con sesiones de house y electrónica."},
  {s:"ocio", n:"LAB theCLUB", b:"Chamartín", a:"Estación de Chamartín, planta ático", m:"", i:"Club de electrónica y fiestas de gran formato."},
  {s:"ocio", n:"Fabrik", b:"Humanes de Madrid", a:"Av. de la Industria, 82", m:"", i:"Macrodiscoteca de electrónica, fuera de la ciudad."},
  {s:"teatro", n:"Teatros del Canal", b:"Chamberí", a:"C/ de Cea Bermúdez, 1", m:"", i:"Teatro, danza y música de la Comunidad de Madrid."},
  {s:"teatro", n:"Teatro Circo Price", b:"Embajadores", a:"Ronda de Atocha, 35", m:"", i:"Circo todo el año y conciertos de Inverfest en invierno."},
  {s:"rock", n:"Barracudas Rock Bar", b:"Parque de las Avenidas", a:"C/ Brescia, 19", m:"Parque de las Avenidas", i:"Bar de rock y metal con conciertos."},
  {s:"rock", n:"Sala Nazca", b:"Tetuán", a:"C/ de Orense, 24", m:"Nuevos Ministerios (L6, L8, L10), Santiago Bernabéu (L10)", i:"Conciertos de rock, gótico y dark wave."},
  {s:"rock", n:"Fun House", b:"Chamberí", a:"C/ de Palafox, 8", m:"Bilbao (L1, L4), Quevedo (L2)", i:"Bar de garaje y rock and roll con conciertos pequeños."},
  {s:"rock", n:"Sala Silikona", b:"Moratalaz", a:"Plaza del Encuentro, 1", m:"", i:"Sala de rock alternativo y punk."},
  {s:"rock", n:"Sala Uni", b:"Chamberí", a:"C/ de Cea Bermúdez, 21", m:"Canal (L2, L7), Islas Filipinas (L7)", i:"Sala de conciertos de rock, metal y punk."},
  {s:"rock", n:"Honky Tonk", b:"Chamberí", a:"C/ de Covarrubias, 24", m:"Bilbao (L1, L4), Alonso Martínez (L4, L5, L10)", i:"Bar de rock y blues con jam los jueves."},
  {s:"rock", n:"Hangar 48", b:"La Latina", a:"C/ Bailén, 24", m:"La Latina (L5)", i:"Sala con conciertos de rock y otros géneros, y club de noche."},
  {s:"rock", n:"Sala La Trinchera", b:"Puente de Vallecas", a:"C/ Josefa Díaz, 4", m:"", i:"Sala de punk y rock en el Mercado de Numancia, con sesiones vermut."},
  {s:"rock", n:"Sala Starving", b:"Barrio del Pilar", a:"C/ Fermín Caballero, 69", m:"Herrera Oria (L9)", i:"Sala de rock, punk y metal con bandas emergentes."},
  {s:"rock", n:"Sala Tarambana", b:"Carabanchel", a:"C/ Dolores Armengot, 31", m:"", i:"Sala pequeña de rock, post punk y bandas emergentes."},
  {s:"independiente", n:"Sala But", b:"Centro", a:"C/ de Barceló, 11", m:"Tribunal (L1, L10), Bilbao (L1, L4), Alonso Martínez (L4, L5, L10)", i:"Conciertos de tamaño medio y club de noche."},
  {s:"independiente", n:"Libertad 8", b:"Chueca", a:"C/ Libertad, 8", m:"Chueca (L5), Banco de España (L2)", i:"Café de cantautores con directos cada noche."},
  {s:"independiente", n:"Búho Real", b:"Chueca", a:"C/ Regueros, 5", m:"Alonso Martínez (L4, L5, L10), Chueca (L5)", i:"Sala pequeña desde 1984 con pop rock acústico y cantautores."},
  {s:"independiente", n:"Maravillas Club", b:"Malasaña", a:"C/ de San Vicente Ferrer, 33", m:"Tribunal (L1, L10), Noviciado (L2, L3, L10)", i:"Club de conciertos y sesiones en Malasaña."},
  {s:"flamenco", n:"Corral de la Morería", b:"La Latina", a:"C/ Morería, 17", m:"La Latina (L5)", i:"Tablao histórico, considerado la catedral del flamenco."},
  {s:"flamenco", n:"Cardamomo", b:"Barrio de las Letras", a:"C/ Echegaray, 15", m:"Sevilla (L2), Sol (L1, L2, L3)", i:"Tablao céntrico con pases cada noche."},
  {s:"flamenco", n:"Villa Rosa", b:"Barrio de las Letras", a:"Plaza de Santa Ana, 15", m:"Sol (L1, L2, L3), Antón Martín (L1)", i:"Tablao clásico con fachada de azulejos."},
  {s:"flamenco", n:"Las Tablas", b:"Moncloa", a:"Plaza de España, 9", m:"Plaza de España (L2, L3, L10)", i:"Tablao pequeño y cercano."},
  {s:"flamenco", n:"Corral de la Pacheca", b:"Chamartín", a:"C/ Juan Ramón Jiménez, 26", m:"Cuzco (L10)", i:"Tablao con cena y espectáculo."},
  {s:"cine", n:"Cine Doré", b:"Lavapiés", a:"C/ Santa Isabel, 3", m:"Antón Martín (L1)", i:"Sede de la Filmoteca Española. Cine clásico a precio bajo."},
  {s:"cine", n:"Cineteca Madrid", b:"Arganzuela", a:"Matadero, Paseo de la Chopera, 14", m:"Legazpi (L3, L6)", i:"Documental, cine de autor y ciclos."},
  {s:"cine", n:"Golem Madrid", b:"Moncloa", a:"C/ Martín de los Heros, 14", m:"Plaza de España (L2, L3, L10)", i:"Cine en versión original."},
  {s:"cine", n:"Renoir Princesa", b:"Moncloa", a:"C/ Princesa, 3", m:"Plaza de España (L2, L3, L10)", i:"Estrenos de autor en versión original."},
  {s:"cine", n:"Sala Equis", b:"La Latina", a:"C/ Duque de Alba, 4", m:"Tirso de Molina (L1)", i:"Cine y bar en una antigua sala X."},
  {s:"cine", n:"Cine Estudio", b:"Centro", a:"Círculo de Bellas Artes, C/ Alcalá, 42", m:"Banco de España (L2)", i:"Ciclos y clásicos en el Círculo."},
  {s:"museos", n:"Museo del Prado", b:"Retiro", a:"Paseo del Prado, s/n", m:"Banco de España (L2), Estación del Arte (L1)", i:"Pintura europea de los siglos XII al XIX."},
  {s:"museos", n:"Museo Reina Sofía", b:"Lavapiés", a:"C/ Santa Isabel, 52", m:"Estación del Arte (L1)", i:"Arte moderno y contemporáneo."},
  {s:"museos", n:"Museo Thyssen", b:"Centro", a:"Paseo del Prado, 8", m:"Banco de España (L2)", i:"Colección privada del siglo XIII al XX."},
  {s:"exposiciones", n:"CaixaForum Madrid", b:"Centro", a:"Paseo del Prado, 36", m:"Estación del Arte (L1)", i:"Exposiciones temporales y jardín vertical."},
  {s:"exposiciones", n:"CentroCentro", b:"Retiro", a:"Plaza de Cibeles, 1", m:"Banco de España (L2)", i:"Exposiciones y conciertos en el Palacio de Cibeles."},
  {s:"museos", n:"Museo Sorolla", b:"Chamberí", a:"C/ General Martínez Campos, 37", m:"Iglesia (L1), Gregorio Marañón (L7, L10)", i:"Casa-museo del pintor con su jardín."},
  {s:"museos", n:"Museo Lázaro Galdiano", b:"Salamanca", a:"C/ Serrano, 122", m:"Gregorio Marañón (L7, L10)", i:"Colección privada de arte y objetos en un palacete."},
  {s:"museos", n:"Museo Arqueológico Nacional", b:"Salamanca", a:"C/ Serrano, 13", m:"Serrano (L4), Colón (L4)", i:"De la Prehistoria a la Edad Moderna."},
  {s:"museos", n:"Museo del Romanticismo", b:"Malasaña", a:"C/ San Mateo, 13", m:"Tribunal (L1, L10)", i:"La vida en el Madrid del siglo XIX."},
  {s:"museos", n:"Museo de Historia de Madrid", b:"Malasaña", a:"C/ Fuencarral, 78", m:"Tribunal (L1, L10)", i:"La historia de la ciudad. Entrada gratuita."},
  {s:"museos", n:"Museo Cerralbo", b:"Moncloa", a:"C/ Ventura Rodríguez, 17", m:"Ventura Rodríguez (L3), Plaza de España (L2, L3, L10)", i:"Palacio con la colección del marqués de Cerralbo."},
  {s:"museos", n:"Museo de América", b:"Moncloa", a:"Av. Reyes Católicos, 6", m:"Moncloa (L3, L6)", i:"Arqueología y arte de América."},
  {s:"museos", n:"Museo Nacional de Ciencias Naturales", b:"Chamberí", a:"C/ José Gutiérrez Abascal, 2", m:"Gregorio Marañón (L7, L10)", i:"Fósiles, minerales y naturaleza."},
  {s:"museos", n:"Museo del Traje", b:"Moncloa", a:"Av. Juan de Herrera, 2", m:"Ciudad Universitaria (L6)", i:"Historia de la moda y la indumentaria."},
  {s:"museos", n:"Museo Nacional de Artes Decorativas", b:"Retiro", a:"C/ Montalbán, 12", m:"Banco de España (L2), Retiro (L2)", i:"Mobiliario, cerámica y diseño."},
  {s:"museos", n:"Real Academia de Bellas Artes de San Fernando", b:"Centro", a:"C/ Alcalá, 13", m:"Sevilla (L2), Sol (L1, L2, L3)", i:"Goya, Zurbarán y Rubens en el centro."},
  {s:"museos", n:"Galería de las Colecciones Reales", b:"Centro", a:"C/ Bailén, s/n", m:"Ópera (L2, L5, R)", i:"Colecciones de la Corona junto al Palacio Real."},
  {s:"museos", n:"Museo ICO", b:"Barrio de las Letras", a:"C/ Zorrilla, 3", m:"Sevilla (L2), Banco de España (L2)", i:"Arquitectura, ingeniería y diseño."},
  {s:"museos", n:"Museo de San Isidro", b:"La Latina", a:"Plaza de San Andrés, 2", m:"La Latina (L5)", i:"Los orígenes de Madrid. Gratuito."},
  {s:"museos", n:"Museo del Ferrocarril", b:"Arganzuela", a:"Paseo de las Delicias, 61", m:"Delicias (L3)", i:"Trenes históricos en la antigua estación de Delicias."},
  {s:"museos", n:"Casa Museo Lope de Vega", b:"Barrio de las Letras", a:"C/ Cervantes, 11", m:"Antón Martín (L1)", i:"La casa donde vivió Lope de Vega."},
  {s:"museos", n:"Museo de Arte Contemporáneo", b:"Malasaña", a:"Conde Duque, C/ Conde Duque, 9-11", m:"San Bernardo (L2, L4), Noviciado (L2)", i:"Arte contemporáneo de la colección municipal."},
  {s:"exposiciones", n:"Fundación MAPFRE · Sala Recoletos", b:"Salamanca", a:"Paseo de Recoletos, 23", m:"Colón (L4), Banco de España (L2)", i:"Fotografía y pintura de los siglos XIX y XX."},
  {s:"exposiciones", n:"Fundación Juan March", b:"Salamanca", a:"C/ Castelló, 77", m:"Núñez de Balboa (L5, L9)", i:"Arte moderno y contemporáneo. Gratis."},
  {s:"exposiciones", n:"Fundación Canal · Castellana 214", b:"Chamartín", a:"Paseo de la Castellana, 214", m:"Plaza de Castilla (L1, L9, L10)", i:"Grandes muestras de fotografía."},
  {s:"exposiciones", n:"Sala Alcalá 31", b:"Centro", a:"C/ Alcalá, 31", m:"Sevilla (L2)", i:"Sala de arte de la Comunidad de Madrid. Gratis."},
  {s:"exposiciones", n:"Sala de Arte Joven", b:"Salamanca", a:"Av. de América, 13", m:"Avenida de América (L4, L6, L7, L9)", i:"Artistas jóvenes. Gratis."},
  {s:"exposiciones", n:"Biblioteca Nacional", b:"Salamanca", a:"Paseo de Recoletos, 20-22", m:"Colón (L4)", i:"Exposiciones de libros, mapas y archivos. Gratis."},
  {s:"exposiciones", n:"Complejo El Águila", b:"Arganzuela", a:"C/ Ramírez de Prado, 3", m:"Delicias (L3)", i:"Antigua fábrica de cerveza con sala de exposiciones."},
  {s:"exposiciones", n:"Centro Cultural Eduardo Úrculo", b:"Tetuán", a:"Plaza Donoso, 5", m:"Ventilla", i:"Centro cultural del distrito con sala de exposiciones."},
  {s:"exposiciones", n:"Salas de Exposiciones Pablo Serrano", b:"Tetuán", a:"C/ Bravo Murillo, 357", m:"Valdeacederas", i:"Sala municipal del distrito de Tetuán."},
  {s:"exposiciones", n:"Belmonte", b:"Carabanchel", a:"", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Benveniste Contemporary", b:"Carabanchel", a:"C/ Nicolás Morales, 37", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Galería Nueva", b:"Carabanchel", a:"C/ Alejandro Sánchez, 94", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Ginsberg + TZU", b:"Carabanchel", a:"", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"La Gran", b:"Carabanchel", a:"", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"La oficina", b:"Carabanchel", a:"C/ Morenés Arteaga, 9", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Memoria", b:"Carabanchel", a:"C/ Morenés Arteaga, 18", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Planta1", b:"Carabanchel", a:"", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Sabrina Amrani", b:"Carabanchel", a:"C/ Sallaberry, 52", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"VETA by Fer Francés", b:"Carabanchel", a:"C/ Antoñita Jiménez", m:"Oporto (L5, L6), Urgel (L5), Opañel (L6)", i:"Galería del circuito Círculo Carabanchel."},
  {s:"exposiciones", n:"Centro Cultural Casa del Reloj", b:"Arganzuela", a:"Paseo de la Chopera, 6", m:"Legazpi (L3, L6)", i:"Sala de exposiciones La Lonja, conciertos y talleres."},
  {s:"exposiciones", n:"C. D. I. Ángel del Río", b:"Arganzuela", a:"C/ Canarias, 17", m:"Palos de la Frontera", i:"Centro dotacional con sala de exposiciones."},
  {s:"exposiciones", n:"Centro Cultural Benjamín Palencia", b:"Villa de Vallecas", a:"Av. de la Gavia, 55", m:"La Gavia (L1)", i:"Exposiciones, charlas y cine gratis."},
  {s:"exposiciones", n:"Centro Sociocultural Francisco Fatou", b:"Villa de Vallecas", a:"C/ Manuel Vélez, 10", m:"", i:"Exposiciones y actividades de barrio."},
  {s:"exposiciones", n:"Centro Cultural Zazuar", b:"Villa de Vallecas", a:"C/ Zazuar, 4", m:"", i:"Conciertos y actividades del distrito."},
  {s:"exposiciones", n:"Centro Cultural Paco de Lucía", b:"Latina", a:"Av. de las Águilas, 2", m:"Aluche (L5)", i:"Auditorio y exposiciones del distrito."},
  {s:"exposiciones", n:"Centro Cultural San Juan Bautista", b:"Ciudad Lineal", a:"C/ San Nemesio, 4", m:"Avenida de la Paz (L4)", i:"Sede del Festival de Jazz de Ciudad Lineal."},
  {s:"exposiciones", n:"Centro Cultural Galileo", b:"Chamberí", a:"C/ Galileo, 39", m:"Quevedo (L2)", i:"Dos salas de exposiciones y conciertos."},
  {s:"exposiciones", n:"Centro Cultural Nicolás Salmerón", b:"Chamartín", a:"C/ Mantuano, 51", m:"Cruz del Rayo (L9), Prosperidad (L4)", i:"Conciertos y exposiciones del distrito."},
  {s:"exposiciones", n:"Centro Cultural Valdebernardo", b:"Vicálvaro", a:"Bulevar Indalecio Prieto, 21", m:"Valdebernardo (L9)", i:"Teatro, títeres y exposiciones."},
  {s:"exposiciones", n:"Centro Sociocultural Santa Petronila", b:"Villaverde", a:"C/ María Martínez Oviol, 12", m:"Villaverde Bajo-Cruce (L3)", i:"Actividades culturales de barrio."},
  {s:"exposiciones", n:"Centro Cultural Casa de Vacas", b:"Retiro", a:"Parque de El Retiro", m:"Retiro (L2)", i:"Sala de exposiciones y conciertos en el parque."},
  {s:"exposiciones", n:"Centro Cultural Buenavista", b:"Salamanca", a:"Av. de los Toreros, 5", m:"Diego de León (L4, L5, L6)", i:"Cine, charlas y exposiciones."},
  {s:"exposiciones", n:"Centro Cultural Emilia Pardo Bazán", b:"Salamanca", a:"C/ de Goya, 1", m:"Colón (L4), Serrano (L4)", i:"Flamenco, música y exposiciones."},
  {s:"exposiciones", n:"Centro Cultural Alfonso Ussía-Valdebebas", b:"Hortaleza", a:"C/ Jordi Solé Tura, 34", m:"", i:"Cine infantil y actividades culturales."},
  {s:"exposiciones", n:"Silo de Hortaleza", b:"Hortaleza", a:"C/ Mar de las Antillas", m:"Parque de Santa María (L4), San Lorenzo (L4)", i:"Antiguo silo convertido en sala de exposiciones."},
  {s:"exposiciones", n:"Centro Cultural La Vaguada", b:"Fuencarral-El Pardo", a:"Av. de Monforte de Lemos, 38", m:"Barrio del Pilar (L9), Peñagrande (L7)", i:"Salones de arte abstracto y realista cada año."},
  {s:"exposiciones", n:"Sala de exposiciones Junta de Usera", b:"Usera", a:"Av. de Rafaela Ybarra, 41", m:"Plaza Elíptica (L6, L11)", i:"Muestras temporales gratuitas."},
  {s:"exposiciones", n:"Centro Juvenil Pipo Velasco", b:"Usera", a:"C/ Avena, 5", m:"Plaza Elíptica (L6, L11)", i:"Danza y artes escénicas para jóvenes."},
  {s:"exposiciones", n:"Espacio Opañel", b:"Carabanchel", a:"", m:"Opañel (L6)", i:"Espacio municipal de Distrito 11 con exposiciones."},
  {s:"exposiciones", n:"Espacio Oporto", b:"Carabanchel", a:"", m:"Oporto (L5, L6)", i:"Espacio municipal de Distrito 11 con exposiciones."},
  {s:"exposiciones", n:"Espacio Comillas", b:"Carabanchel", a:"", m:"", i:"Espacio municipal de Distrito 11 con exposiciones."},
  {s:"exposiciones", n:"Espacio Vista Alegre", b:"Carabanchel", a:"", m:"Vista Alegre (L5)", i:"Espacio municipal de Distrito 11 con exposiciones."}
];
let EVENTS = [], UPDATED = '', LOADING = true;
const CENTRO_B = ['Centro','Barrio de las Letras','Lavapiés','Malasaña','Chueca','La Latina','Sol','Huertas','Austrias','Embajadores'];
const CENTRO_V = /caf[eé] central|caf[eé] berl[ií]n|el despertar|bogui|teatro espa[ñn]ol|sala el sol|caf[eé] la palma|conde duque|casa encendida|c[ií]rculo de bellas artes|cine estudio|\btempo\b|morer[ií]a|cardamomo|villa rosa|1911|las tablas|cine dor[eé]|filmoteca|golem|renoir|sala equis|reina sof[ií]a|thyssen|museo del prado|caixaforum|centrocentro|teatro real|pav[oó]n|teatro lara|wurlitzer|siroco|libertad 8|maravillas|sala but|independance|teatro de la comedia|valle-incl[aá]n|zarzuela|real academia de bellas|colecciones reales|historia de madrid|romanticismo|san isidro|lope de vega|museo ico|alcal[aá] 31|teatro flamenco madrid|caf[eé] de chinitas|las carboneras|t[ií]vole|lavapi[eé]s|malasa[ñn]a|chueca|la latina|\bsol\b|gran v[ií]a|callao/i;
const isCentro = x => x.s.split(' ').includes('centro') || (x.b ? CENTRO_B.includes(x.b) : false) || CENTRO_V.test(x.v||x.n||'');
const MUSIC = ['directo','jazz','flamenco','rock','clasico','independiente'];
const FREE = /gratis|gratuit|entrada libre|free\b/i;
const isFree = e => FREE.test(e.p||'') || FREE.test(e.x||'') || FREE.test(e.n||'');

// Aviso "?": enlaces con poca información (w:1 en events.json)
const QTIP = 'Esta web puede estar caída o no hemos encontrado mucha más información';
const QI = `<span class="q" tabindex="0" role="img" aria-label="${QTIP}" data-tip="${QTIP}">?</span>`;
const isWeak = e => !!e.w;
(function(){
  const st = document.createElement('style');
  st.textContent = '.q{display:inline-flex;align-items:center;justify-content:center;width:1.5em;height:1.5em;margin-left:6px;border:1px solid var(--muted);border-radius:50%;color:var(--muted);font:500 .72em/1 var(--mono);cursor:help;vertical-align:baseline;user-select:none;-webkit-user-select:none}.q:hover,.q:focus-visible{color:var(--fg);border-color:var(--fg)}#qtip{position:fixed;z-index:50;left:0;top:0;max-width:min(240px,calc(100vw - 16px));padding:6px 9px;border-radius:6px;background:var(--fg);color:var(--bg);font:400 12px/1.4 var(--body);pointer-events:none;opacity:0;transition:opacity .1s}#qtip.on{opacity:1}';
  document.head.appendChild(st);
  const tip = document.createElement('div');
  tip.id = 'qtip'; tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  const qOf = ev => ev.target && ev.target.closest ? ev.target.closest('.q') : null;
  const show = el => {
    tip.textContent = el.dataset.tip;
    tip.classList.add('on');
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    const x = Math.min(Math.max(8, r.left + r.width/2 - w/2), window.innerWidth - w - 8);
    let y = r.top - h - 8; if (y < 8) y = r.bottom + 8;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  };
  const hide = () => tip.classList.remove('on');
  document.addEventListener('mouseover', ev => { const q = qOf(ev); if (q) show(q); });
  document.addEventListener('mouseout', ev => { if (qOf(ev)) hide(); });
  document.addEventListener('focusin', ev => { const q = qOf(ev); if (q) show(q); });
  document.addEventListener('focusout', ev => { if (qOf(ev)) hide(); });
  document.addEventListener('click', ev => { const q = qOf(ev); if (q) show(q); else hide(); });
  document.addEventListener('scroll', hide, true);
})();

// Móvil (sin ratón): el primer toque marca la fila como al pasar el ratón en el ordenador; el segundo abre el enlace
(function(){
  const touch = window.matchMedia('(hover: none)');
  const st = document.createElement('style');
  st.textContent = '.r1 a{-webkit-tap-highlight-color:transparent}@media (hover:none){.r1{transition:background-color .12s,box-shadow .12s;padding-inline:8px;margin-inline:-8px;border-radius:4px 4px 0 0}.r1.sel{background:color-mix(in srgb,var(--brand) 14%,transparent);box-shadow:inset 0 -2px 0 var(--brand)}a.t:hover,a.t:active,.glink:hover{text-decoration:none}}';
  document.head.appendChild(st);
  const clear = () => document.querySelectorAll('.r1.sel').forEach(r => r.classList.remove('sel'));
  document.addEventListener('click', ev => {
    if (!touch.matches) return;
    const row = ev.target.closest ? ev.target.closest('.r1') : null;
    if (!row) { clear(); return; }
    if (ev.target.closest('a.glink') || ev.target.closest('.q')) return;
    const link = ev.target.closest('a.t') || row.querySelector('a.t');
    if (row.classList.contains('sel') && link && link.getAttribute('href') !== '#') {
      if (!ev.target.closest('a.t')) window.open(link.href, '_blank', 'noopener');
      return;
    }
    ev.preventDefault();
    clear();
    row.classList.add('sel');
  }, true);
})();

const DIA = ["dom","lun","mar","mié","jue","vie","sáb"];
const esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = d => { const t = new Date(d+'T12:00:00'); return `${DIA[t.getDay()]} ${String(t.getDate()).padStart(2,'0')}/${String(t.getMonth()+1).padStart(2,'0')}`; };

let sector = 'todo', view = 'agenda', onlyCentro = false, onlyFree = false;
const DIAL = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
function current(){
  let h = location.hash.slice(1);
  view = h.startsWith('sitios') ? 'sitios' : 'agenda';
  h = h.replace(/^sitios-?/, '');
  return SECTORS[h] ? h : 'todo';
}
const link = (v, s) => '#' + (v==='sitios' ? 'sitios' + (s==='todo' ? '' : '-'+s) : s);

const flat = () => getComputedStyle(document.getElementById('scroller')).overflowY === 'visible';
function posOf(k){
  const sc = document.getElementById('scroller');
  const el = document.querySelector(`#events [data-go="${k}"]`);
  if (!el) return null;
  let y = flat() ? el.getBoundingClientRect().top + window.scrollY : el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
  return Math.max(0, Math.round(y));
}
let goLock = null; // botón pulsado: sigue iluminado aunque la lista toque fondo
function spy(){
  const sc = document.getElementById('scroller');
  const bs = [...document.querySelectorAll('#when button[data-go]')];
  if (!bs.length) return;
  let act = bs[0].dataset.go;
  const fl = flat(), top = fl ? window.scrollY : sc.scrollTop;
  const end = fl ? window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 : sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2;
  if (end) act = goLock || bs[bs.length-1].dataset.go;
  else bs.forEach(b => { const y = posOf(b.dataset.go); if (y != null && y <= top + 8 + (fl && document.getElementById('topbar') && document.getElementById('topbar').classList.contains('on') ? 46 : 0)) act = b.dataset.go; });
  bs.forEach(b => b.setAttribute('aria-pressed', b.dataset.go === act ? 'true' : 'false'));
}

// Calendario: no filtra, abre la caja donde está ese día y baja hasta él
let calRange = null, calMonth = '', calDay = '';
const calEl = document.getElementById('cal'), calBtn = document.getElementById('calBtn');
const MESL = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const daySec = d => document.querySelector(`#events [data-day="${d}"], #later [data-day="${d}"]`);
function drawCal(){
  if (calEl.hidden || !calRange) return;
  const [from, to] = calRange.map(d => d.slice(0,7));
  if (!calMonth || calMonth < from || calMonth > to) calMonth = from;
  const [y, m] = calMonth.split('-').map(Number), first = (new Date(y, m-1, 1).getDay() + 6) % 7;
  let cells = '';
  for (let n = 1; n <= new Date(y, m, 0).getDate(); n++) {
    const d = `${calMonth}-${String(n).padStart(2,'0')}`;
    const cls = [d === calRange[0] ? 'today' : '', d === calDay ? 'on' : ''].join(' ').trim();
    cells += `<button type="button" data-d="${d}" aria-label="${n} de ${MESL[m-1]}"${cls ? ` class="${cls}"` : ''}${n === 1 ? ` style="grid-column:${first+1}"` : ''}${daySec(d) ? '' : ' disabled'}>${n}</button>`;
  }
  calEl.innerHTML = `<div class="calh"><button type="button" data-m="-1" aria-label="Mes anterior"${calMonth <= from ? ' disabled' : ''}>‹</button><span aria-live="polite">${MESL[m-1]} ${y}</span><button type="button" data-m="1" aria-label="Mes siguiente"${calMonth >= to ? ' disabled' : ''}>›</button></div><div class="calg">${['L','M','X','J','V','S','D'].map(x => `<span aria-hidden="true">${x}</span>`).join('')}${cells}</div>`;
}
function openCal(on){ calEl.hidden = !on; calBtn.setAttribute('aria-expanded', on ? 'true' : 'false'); drawCal(); }
function goDay(d){
  const el = daySec(d);
  if (!el) return;
  const box = el.closest('details'), sc = el.closest('.scroller');
  document.getElementById('scroller').closest('details').open = true;
  box.open = true;
  goLock = el.dataset.go || null;
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const top = x => x.getBoundingClientRect().top + window.scrollY;
  if (flat()) window.scrollTo({top: Math.max(0, top(el) - 46), behavior});
  else {
    sc.scrollTop = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - sc.clientTop;
    window.scrollTo({top: Math.max(0, top(box) - 56), behavior});
  }
  spy();
}

function render(){
  sector = current();
  const q = document.getElementById('q').value.toLowerCase();
  document.getElementById('logo-sec').textContent = sector==='todo' ? 'Madrid' : SECTORS[sector];
  document.getElementById('menu').innerHTML = [['agenda','Agenda'],['sitios','Sitios']].map(([k,l]) =>
    `<a href="${link(k, sector)}" ${k===view?'aria-current="page"':''}>${l}</a>`).join('');
  document.getElementById('tabs').innerHTML = Object.entries(SECTORS).map(([k,l]) =>
    `<a href="${link(view, k)}" ${k===sector?'aria-current="page"':''}>${l}</a>`).join('');
  document.getElementById('view-agenda').hidden = view !== 'agenda';
  document.getElementById('centroBtn').setAttribute('aria-pressed', onlyCentro ? 'true' : 'false');
  document.getElementById('gratisBtn').setAttribute('aria-pressed', onlyFree ? 'true' : 'false');
  document.getElementById('view-sitios').hidden = view !== 'sitios';

  const inS = x => sector==='todo' || x.s.split(' ').includes(sector);
  const isMusic = x => x.s.split(' ').some(k => MUSIC.includes(k));
  const isLive = x => ['jazz','flamenco','rock','clasico'].includes(x.s.split(' ').filter(k => k!=='centro')[0]) ? 1 : 0;
  const rank = x => isLive(x) ? 0 : (x.s.split(' ').filter(k => k!=='centro')[0]==='independiente' ? 2 : 1);
  const musicFirst = list => [...list.filter(isMusic), ...list.filter(x => !isMusic(x))];
  const nearFirst = (list, key) => list.map((x, i) => [x, i]).sort((A, B) => key(A[0]).localeCompare(key(B[0])) || (rank(A[0]) - rank(B[0])) || (A[1] - B[1])).map(a => a[0]);
  const match = e => inS(e) && (!onlyCentro || isCentro(e)) && (!onlyFree || isFree(e)) && (e.n+' '+e.v+' '+(e.x||'')).toLowerCase().includes(q);
  const pad = n => String(n).padStart(2,'0'), T = new Date();
  const TODAY = `${T.getFullYear()}-${pad(T.getMonth()+1)}-${pad(T.getDate())}`;
  const dm = d => d.slice(8)+'/'+d.slice(5,7);
  const hasUrl = u => /^https?:\/\//.test(u||'');
  const safeUrl = u => /^https?:\/\//.test(u||'') ? esc(u) : '#';
  const gk = s => s.split(' ').filter(k => k!=='centro')[0] || '';
  const glink = k => SECTORS[k] ? `<a class="glink" href="#${k}" data-g="${k}">${esc(SECTORS[k].toLowerCase())}</a>` : esc(k);
  const gen = s => sector==='todo' ? `<span class="gen">${glink(gk(s))}</span>` : '';
  const hl = x => esc(x).replace(/(agotad[oa]s?|sold out|completo)/gi, '<span class="sold">$1</span>');
  const times = t => t ? String(t).split(/\s*(?:,|\/|·|\by\b|\|)\s*/).filter(Boolean) : [];
  const STATUS = /agotad|sold out|completo|taquilla inversa|últimos días/i;
  const row = (e, date) => { const hs = times(e.t); const tag = gk(e.s)==='independiente' && e.x && !STATUS.test(e.x) ? e.x : ''; return `
    <div class="row r1">
      <div class="d">${esc(date||'')}</div>
      <div class="g">${sector==='todo' ? glink(gk(e.s)) : (tag ? `<span class="xt">${esc(tag)}</span>` : '')}</div>
      <div class="main">${tag && sector==='todo' ? `<span class="xt">${esc(tag)}</span>` : ''}${hasUrl(e.u) ? `<a class="t" href="${safeUrl(e.u)}" target="_blank" rel="noopener">${esc(e.n)}</a>` : `<a class="t nolink" href="#" data-copy="${esc((e.n||'')+' '+(e.v||''))}">${esc(e.n)}</a>`}${isWeak(e) ? QI : ''} <span class="v">${esc(e.v)}${e.x && !tag ? ' · '+hl(e.x) : ''}</span>${e._avail ? `<span class="avail">Disponible hasta ${dm(e._avail)}</span>` : ''}</div>
      <div class="hrs${hs.length>1?' multi':''}">${hs.map(h => `<span>${esc(h)}</span>`).join('')}</div>
      <div class="pr">${e.p ? hl(e.p) : '<span class="na">—</span>'}</div>
    </div>`; };
  const addDays = (d, n) => { const x = new Date(d+'T12:00:00'); x.setDate(x.getDate()+n); return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`; };
  const SOON = addDays(TODAY, 3);
  const NM = new Date(T.getFullYear(), T.getMonth()+2, 0);
  const HORIZON = `${NM.getFullYear()}-${pad(NM.getMonth()+1)}-${pad(NM.getDate())}`;
  const byStart = (a,b) => (a.d+(a.t||'')).localeCompare(b.d+(b.t||''));
  const live = EVENTS.filter(e => match(e) && (e.to ? (e.d <= TODAY && e.to >= TODAY) : false))
    .sort((a,b) => a.to.localeCompare(b.to));
  const liveM = nearFirst(live, e => e.to);
  const future = EVENTS.filter(e => match(e) && e.d >= TODAY && !(e.to && e.d <= TODAY) && e.d <= HORIZON).sort(byStart);
  const soon = nearFirst(future.filter(e => e.d <= SOON), e => e.d), later = nearFirst(future.filter(e => e.d > SOON), e => e.d);
  const dateOf = e => e.lbl || (e.to ? dm(e.d)+' → '+dm(e.to) : fmt(e.d));
  const liveRow = e => row(e.to <= SOON ? {...e, x: e.x ? e.x+' · últimos días' : 'últimos días'} : e, e.lbl || dm(e.to));
  const empty = t => LOADING ? '<div class="empty">Cargando…</div>' : `<div class="empty">${t}</div>`;
  const MESC = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const dateBar = d => { const x = new Date(d+'T12:00:00'); return DIAL[x.getDay()] + ' ' + x.getDate() + ' ' + MESC[x.getMonth()]; };
  const grouped = (list, key, label, rowFn) => { const gs = []; list.forEach(e => { const k = key(e); const g = gs[gs.length-1]; if (g && g.k === k) g.l.push(e); else gs.push({k, l: [e]}); }); return gs.map(g => `<section class="dg" data-day="${esc(g.k)}"><h3>${esc(label(g.k))}</h3>${g.l.map(rowFn).join('')}</section>`).join(''); };
  document.getElementById('runs').innerHTML = liveM.length ? grouped(liveM, e => e.to, k => 'Hasta ' + dateBar(k), liveRow) : empty('Nada en cartel ahora en este sector.');
  const dayName = (d, i) => { const x = new Date(d+'T12:00:00'); const w = DIAL[x.getDay()] + ' ' + x.getDate(); return i===0 ? 'Hoy · '+w : i===1 ? 'Mañana · '+w : w; };
  // Lo que está en cartel (con fecha de fin) también cuenta como plan de hoy: va al final del grupo "Hoy"
  const todayLive = liveM.map(e => ({...e, _live: 1}));
  const days = [0,1,2,3].map(i => addDays(TODAY, i)).map((d, i) => ({d, i, list: soon.filter(e => e.d === d).concat(i === 0 ? todayLive : [])})).filter(g => g.list.length);
  const liveTodayRow = e => row(e, e.lbl || '');
  const dayRows = g => { const st = g.list.filter(e => !e._live), lv = g.list.filter(e => e._live); const R = e => e.to ? row(e, dateOf(e)) : row(e, e.lbl || '');
    return st.map(R).join('') + (lv.length ? lv.map(e => row({...e, _avail: e.to}, e.lbl || '')).join('') : ''); };
  document.getElementById('events').innerHTML = days.length ? days.map(g => `<section class="dg" data-go="d${g.i}" data-day="${g.d}"><h3>${esc(dayName(g.d, g.i))}</h3>` + dayRows(g) + '</section>').join('') : empty('Nada en los próximos días con este filtro.');
  document.getElementById('later').innerHTML = later.length ? grouped(later, e => e.d, dateBar, e => e.to ? row(e, dateOf(e)) : row(e, e.lbl || '')) : (LOADING ? '' : '<div class="empty">Nada más con este filtro.</div>');
  // Botones de días: no filtran, llevan a ese día dentro de la lista y se iluminan al hacer scroll
  const DAYL = ['Hoy','Mañana','Pasado mañana'];
  const go = days.filter(g => g.i < 3).map(g => ['d'+g.i, DAYL[g.i]]);
  const wb = document.getElementById('when');
  wb.innerHTML = go.map(([k,l]) => `<button type="button" data-go="${k}" aria-pressed="false">${l}</button>`).join('');
  wb.parentElement.hidden = go.length < 2;
  spy();
  calRange = [TODAY, HORIZON]; drawCal();

  const pl = musicFirst(PLACES.filter(p => inS(p) && (p.n+' '+p.b+' '+p.i).toLowerCase().includes(q)));
  document.getElementById('places').innerHTML = pl.length ? pl.map(p => {
    const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.n+' '+p.a+' Madrid');
    return `<div class="place">
      <div class="n ev">${gen(p.s)}<div><a href="${map}" target="_blank" rel="noopener">${esc(p.n)} ↗</a></div></div>
      <div class="b">${esc(p.b)}</div>
      <div class="info">${esc(p.i)}</div>
      ${p.a||p.m?`<div class="addr">${esc(p.a)}${p.a&&p.m?' · ':''}${p.m?'Metro '+esc(p.m):''}</div>`:''}
    </div>`;}).join('') : '<div class="empty">Ningún sitio coincide.</div>';
}

document.getElementById('q').addEventListener('input', render);
document.getElementById('when').addEventListener('click', ev => { const b = ev.target.closest('button[data-go]'); if (!b) return; goLock = b.dataset.go; const y = posOf(goLock); if (y != null) { if (flat()) window.scrollTo({top: Math.max(0, y - 46), behavior: 'smooth'}); else document.getElementById('scroller').scrollTo({top: y, behavior: 'smooth'}); } spy(); });
['wheel','touchstart','keydown'].forEach(t => { document.getElementById('scroller').addEventListener(t, () => { goLock = null; }, {passive: true}); window.addEventListener(t, () => { goLock = null; }, {passive: true}); });
document.getElementById('scroller').addEventListener('scroll', spy, {passive: true});
window.addEventListener('scroll', () => { if (flat()) spy(); }, {passive: true});
document.getElementById('centroBtn').addEventListener('click', () => { onlyCentro = !onlyCentro; render(); });
document.getElementById('gratisBtn').addEventListener('click', () => { onlyFree = !onlyFree; render(); });
calBtn.addEventListener('click', () => openCal(calEl.hidden));
calEl.addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  if (b.dataset.m) { const [y, m] = calMonth.split('-').map(Number), x = new Date(y, m-1 + Number(b.dataset.m), 1); calMonth = `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}`; drawCal(); return; }
  calDay = b.dataset.d; openCal(false); goDay(calDay);
});
// composedPath: al cambiar de mes el botón pulsado ya no está en la página
document.addEventListener('click', ev => { if (!calEl.hidden && !ev.composedPath().some(x => x === calEl || x === calBtn)) openCal(false); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !calEl.hidden) { openCal(false); calBtn.focus(); } });
document.addEventListener('click', ev => { const a = ev.target.closest('a.glink'); if (!a) return; ev.preventDefault(); const k = a.dataset.g; location.hash = view==='sitios' ? 'sitios-'+k : k; document.getElementById('tabs').scrollIntoView({behavior:'smooth', block:'start'}); });
window.addEventListener('hashchange', () => { goLock = null; document.getElementById('scroller').scrollTop = 0; render(); });
render();
// Clásico: orquestas, coros, ópera y cámara que llegan como "independiente" (o ópera en teatro) pasan a la sección Clásico
const CLASICO = /orquest|sinf[oó]n|symphon|filarm|\bcoral\b|\bcoro\b|escolan|[oó]rgano|barroc|camerata|conservatorio|banda de m[uú]sica|cuarteto|[oó]pera|zarzuela|auditorio nacional|juan march|ibermúsica|recital|cl[aá]sic|gaudete/i;
const NO_CLASICO = /g[oó]spel|soul|jazz|swing|rock|\bpop\b|flamenc|zambomba|tributo|cumbia/i;
const classify = list => list.map(e => {
  const s = e.s.split(' '), txt = e.n+' '+e.v+' '+(e.x||'');
  const opera = s.includes('teatro') && /[oó]pera|zarzuela/i.test(e.x||'');
  if (s.includes('clasico') || !(opera || (s[0]==='independiente' && CLASICO.test(txt) && !NO_CLASICO.test(txt)))) return e;
  return {...e, s: ['clasico', ...s.filter(k => k!=='independiente' && k!=='clasico')].join(' ')};
});
Promise.all([
  fetch('/events.json', {cache:'no-store'}).then(r => r.json()),
  fetch('/extra.json', {cache:'no-store'}).then(r => r.ok ? r.json() : {events:[]}).catch(() => ({events:[]})),
  // manual.json: eventos que Alex manda a mano; nada automático lo toca
  fetch('/manual.json', {cache:'no-store'}).then(r => r.ok ? r.json() : {events:[]}).catch(() => ({events:[]}))
]).then(([d, x, m]) => {
  const seen = new Set();
  EVENTS = classify([].concat(Array.isArray(m.events) ? m.events : [], Array.isArray(d.events) ? d.events : [], Array.isArray(x.events) ? x.events : []).filter(e => { if (!(e && e.s && e.d && e.n)) return false; const k = e.n+'|'+e.d+'|'+e.v; if (seen.has(k)) return false; seen.add(k); return true; }));
  UPDATED = d.updated || '';
  const t = new Date(UPDATED);
  document.getElementById('updated').textContent = isNaN(t) ? '' :
    'Actualizado el ' + t.toLocaleString('es-ES', {day:'numeric', month:'long', hour:'2-digit', minute:'2-digit', timeZone:'Europe/Madrid'});
}).catch(() => {
  document.getElementById('updated').textContent = 'No se pudo cargar la programación. Recarga la página.';
}).finally(() => { LOADING = false; render(); });

// Evento sin enlace válido: al pulsar sale un bocadillo con botón para copiar el nombre
(function(){
  const st = document.createElement('style');
  st.textContent = '#nlb{position:absolute;z-index:60;max-width:min(300px,calc(100vw - 24px));padding:12px 14px;border-radius:10px;background:var(--fg);color:var(--bg);font:400 13px/1.45 var(--body);box-shadow:0 6px 24px rgba(0,0,0,.25)}#nlb p{margin:0 0 10px}#nlb button{display:inline-flex;align-items:center;gap:8px;font:500 13px var(--body);padding:6px 12px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer}#nlb svg{width:15px;height:15px;flex:none}#nlb button:focus-visible{outline:2px solid var(--brand);outline-offset:2px}';
  document.head.appendChild(st);
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  let box = null, openedAt = 0;
  const close = () => { if (box) { box.remove(); box = null; } };
  const copy = txt => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => {
    const t = document.createElement('textarea'); t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (_) {} t.remove();
  });
  document.addEventListener('click', ev => {
    const a = ev.target.closest('a.nolink');
    if (!a) { if (!ev.target.closest('#nlb')) close(); return; }
    ev.preventDefault(); close();
    const txt = a.dataset.copy || a.textContent;
    box = document.createElement('div'); box.id = 'nlb'; box.setAttribute('role', 'dialog');
    box.innerHTML = '<p>No hemos conseguido un enlace válido para este evento. Copia el nombre, pégalo en tu navegador y búscalo a mano.</p><button type="button">' + ICON + '<span>Copiar nombre</span></button>';
    document.body.appendChild(box);
    const r = a.getBoundingClientRect(), w = box.offsetWidth;
    box.style.left = Math.max(8, Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - w - 8)) + 'px';
    box.style.top = (window.scrollY + r.bottom + 8) + 'px';
    const b = box.querySelector('button'); b.focus({preventScroll:true}); openedAt = Date.now();
    b.addEventListener('click', () => copy(txt).then(() => { b.querySelector('span').textContent = '¡Copiado!'; setTimeout(close, 1200); }));
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') close(); });
  window.addEventListener('scroll', () => { if (Date.now() - openedAt > 600) close(); }, true);
})();

// Botón para volver arriba (móvil): aparece al bajar más de una pantalla
(function(){
  const st = document.createElement('style');
  st.textContent = '#totop{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:50;width:44px;height:44px;border-radius:50%;border:0;background:var(--brand);color:var(--on-brand);box-shadow:0 2px 12px rgba(0,0,0,.28);display:none;align-items:center;justify-content:center;cursor:pointer;padding:0}#totop.on{display:flex}#totop svg{width:20px;height:20px}@media (min-width:821px){#totop{display:none!important}}';
  document.head.appendChild(st);
  const b = document.createElement('button');
  b.id = 'totop'; b.type = 'button'; b.setAttribute('aria-label', 'Volver arriba');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
  b.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  document.body.appendChild(b);
  const upd = () => b.classList.toggle('on', window.scrollY > window.innerHeight * 0.9);
  window.addEventListener('scroll', upd, {passive: true}); upd();
})();


// Barra lima fija con el logo: aparece al bajar (cuando la cabecera se va) y al tocarla sube arriba
(function(){
  const mark = document.querySelector('header .mark');
  if (!mark) return;
  const bar = document.createElement('button');
  bar.id = 'topbar'; bar.type = 'button'; bar.setAttribute('aria-label', 'Volver arriba');
  const logo = mark.cloneNode(true); logo.removeAttribute('class'); logo.setAttribute('aria-hidden', 'true');
  bar.appendChild(logo);
  const st = document.createElement('style');
  st.textContent = '#topbar{position:fixed;top:0;left:0;right:0;z-index:70;height:calc(46px + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) 0 0;border:0;background:var(--brand);display:flex;align-items:center;justify-content:center;cursor:pointer;transform:translateY(-110%);transition:transform .2s;box-shadow:0 2px 10px rgba(0,0,0,.18)}#topbar.on{transform:none}#topbar svg{height:26px;width:auto;display:block}@media (max-width:620px){.scroller h3{top:var(--tb,0px)}}';
  document.head.appendChild(st);
  document.body.appendChild(bar);
  bar.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  const band = document.querySelector('.band');
  const upd = () => { const on = window.scrollY > (band ? band.offsetHeight : 200); bar.classList.toggle('on', on); document.documentElement.style.setProperty('--tb', on ? '46px' : '0px'); };
  window.addEventListener('scroll', upd, {passive: true}); window.addEventListener('resize', upd); upd();
})();
