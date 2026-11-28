-- =====================================================================
-- DATOS DE PRUEBA - API Rutas Turísticas
-- =====================================================================
-- IMPORTANTE: ejecutar DESPUÉS de haber arrancado la API al menos una vez,
-- porque Hibernate (spring.jpa.hibernate.ddl-auto=update) es quien crea
-- las tablas y las secuencias (pais_id_seq, ciudad_id_seq, etc.).
--
-- Base de datos: rutas  (ver application.properties)
--
-- Se puede ejecutar varias veces: "ON CONFLICT DO NOTHING" evita duplicados
-- gracias a las restricciones UNIQUE de las entidades.
-- Los id se generan con nextval(...) para que la secuencia de Hibernate
-- quede sincronizada y la API pueda seguir insertando sin errores.
-- =====================================================================

BEGIN;

-- ---------------------------------------------------------------------
-- PAISES
-- ---------------------------------------------------------------------
INSERT INTO pais (id, nombre, codigoalfa2) VALUES
    (nextval('pais_id_seq'), 'Colombia',       'CO'),
    (nextval('pais_id_seq'), 'Francia',        'FR'),
    (nextval('pais_id_seq'), 'España',         'ES'),
    (nextval('pais_id_seq'), 'Italia',         'IT'),
    (nextval('pais_id_seq'), 'Japón',          'JP'),
    (nextval('pais_id_seq'), 'México',         'MX'),
    (nextval('pais_id_seq'), 'Perú',           'PE'),
    (nextval('pais_id_seq'), 'Estados Unidos', 'US'),
    (nextval('pais_id_seq'), 'Egipto',         'EG')
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------
-- TIPOS DE RUTA
-- ---------------------------------------------------------------------
INSERT INTO tipo (id, nombre) VALUES
    (nextval('tipo_id_seq'), 'Peatonal'),
    (nextval('tipo_id_seq'), 'Bus turístico'),
    (nextval('tipo_id_seq'), 'Fluvial'),
    (nextval('tipo_id_seq'), 'Ciclística'),
    (nextval('tipo_id_seq'), 'Teleférico')
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------
-- CIUDADES
-- La columna que apunta al país puede llamarse "id_pais" o "idpais"
-- según la estrategia de nombres de Spring Boot, así que se detecta.
-- ---------------------------------------------------------------------
DO $$
DECLARE
    columna_pais TEXT;
BEGIN
    SELECT column_name INTO columna_pais
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'ciudad'
      AND column_name IN ('id_pais', 'idpais')
    LIMIT 1;

    IF columna_pais IS NULL THEN
        RAISE EXCEPTION 'No se encontró la columna del país en la tabla ciudad. ¿Ya se ejecutó la API?';
    END IF;

    EXECUTE format($sql$
        INSERT INTO ciudad (id, nombre, %I, latitud, longitud)
        SELECT nextval('ciudad_id_seq'), v.nombre, p.id, v.latitud, v.longitud
        FROM (VALUES
            ('Medellín',         'Colombia',        6.2442000,  -75.5812000),
            ('Bogotá',           'Colombia',        4.7110000,  -74.0721000),
            ('Cartagena',        'Colombia',       10.3910000,  -75.4794000),
            ('París',            'Francia',        48.8566000,    2.3522000),
            ('Barcelona',        'España',         41.3874000,    2.1686000),
            ('Madrid',           'España',         40.4168000,   -3.7038000),
            ('Roma',             'Italia',         41.9028000,   12.4964000),
            ('Venecia',          'Italia',         45.4408000,   12.3155000),
            ('Tokio',            'Japón',          35.6762000,  139.6503000),
            ('Kioto',            'Japón',          35.0116000,  135.7681000),
            ('Ciudad de México', 'México',         19.4326000,  -99.1332000),
            ('Cancún',           'México',         21.1619000,  -86.8515000),
            ('Cusco',            'Perú',          -13.5320000,  -71.9675000),
            ('Nueva York',       'Estados Unidos', 40.7128000,  -74.0060000),
            ('El Cairo',         'Egipto',         30.0444000,   31.2357000)
        ) AS v(nombre, pais, latitud, longitud)
        JOIN pais p ON p.nombre = v.pais
        ON CONFLICT DO NOTHING
    $sql$, columna_pais);
END $$;

-- ---------------------------------------------------------------------
-- RUTAS  (Madrid, Cancún y El Cairo quedan sin rutas a propósito,
--         para probar cómo se ve una ciudad vacía)
-- ---------------------------------------------------------------------
INSERT INTO ruta (id, nombre, idciudad, idtipo, descripcion)
SELECT nextval('ruta_id_seq'), v.nombre, c.id, t.id, v.descripcion
FROM (VALUES
    ('Medellín',         'Centro y Plaza Botero',            'Peatonal',      'Recorrido a pie por el centro histórico y cultural de Medellín.'),
    ('Medellín',         'Metrocable a Parque Arví',         'Teleférico',    'Subida en Metrocable desde el valle hasta el parque ecológico Arví.'),
    ('Medellín',         'Graffitour Comuna 13',             'Peatonal',      'Arte urbano, escaleras eléctricas y la historia de transformación de la Comuna 13.'),
    ('Bogotá',           'Bogotá Colonial',                  'Peatonal',      'La Candelaria, museos y el cerro tutelar de la ciudad.'),
    ('Cartagena',        'Ciudad Amurallada',                'Peatonal',      'Recorrido por el centro histórico y las fortificaciones.'),
    ('París',            'Crucero Histórico por el Sena',    'Fluvial',       'Paseo en barco por los monumentos a orillas del Sena.'),
    ('París',            'Montmartre a pie',                 'Peatonal',      'El barrio de los artistas, sus calles empinadas y el Sagrado Corazón.'),
    ('Barcelona',        'Ruta Modernista de Gaudí',         'Bus turístico', 'Las obras más reconocidas de Antoni Gaudí.'),
    ('Roma',             'Roma Imperial',                    'Peatonal',      'Del Coliseo al Panteón pasando por la Fontana di Trevi.'),
    ('Venecia',          'Gran Canal en Góndola',            'Fluvial',       'Paseo clásico por el Gran Canal de Venecia.'),
    ('Tokio',            'Tokio Tradicional y Moderno',      'Bus turístico', 'Templos antiguos y los barrios más modernos de Tokio.'),
    ('Kioto',            'Templos de Kioto en Bicicleta',    'Ciclística',    'Santuarios y templos emblemáticos de la antigua capital.'),
    ('Ciudad de México', 'Centro Histórico y Chapultepec',   'Bus turístico', 'Del Zócalo al Bosque de Chapultepec.'),
    ('Cusco',            'Valle Sagrado de los Incas',       'Bus turístico', 'Sitios arqueológicos entre Cusco y Ollantaytambo.'),
    ('Nueva York',       'Manhattan Clásico',                'Bus turístico', 'Los íconos de Manhattan de norte a sur.')
) AS v(ciudad, nombre, tipo, descripcion)
JOIN ciudad c ON c.nombre = v.ciudad
JOIN tipo t   ON t.nombre = v.tipo
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------
-- PARADAS  (tiempo en minutos)
-- ---------------------------------------------------------------------
INSERT INTO parada (id, orden, nombre, idruta, latitud, longitud, tiempo, descripcion)
SELECT nextval('parada_id_seq'), v.orden, v.nombre, r.id, v.latitud, v.longitud, v.tiempo, v.descripcion
FROM (VALUES
    -- Medellín
    ('Centro y Plaza Botero', 1, 'Plaza Botero',                6.2520000, -75.5683000, 30, 'Esculturas de Fernando Botero al aire libre.'),
    ('Centro y Plaza Botero', 2, 'Museo de Antioquia',          6.2525000, -75.5689000, 60, 'Colección de arte colombiano.'),
    ('Centro y Plaza Botero', 3, 'Parque de las Luces',         6.2445000, -75.5716000, 15, 'Plaza con columnas iluminadas.'),
    ('Centro y Plaza Botero', 4, 'Pueblito Paisa',              6.2368000, -75.5799000, 40, 'Réplica de un pueblo antioqueño con vista a la ciudad.'),
    ('Metrocable a Parque Arví', 1, 'Estación Acevedo',         6.3003000, -75.5583000, 10, 'Conexión entre el metro y el Metrocable.'),
    ('Metrocable a Parque Arví', 2, 'Estación Santo Domingo',   6.2928000, -75.5420000, 20, 'Biblioteca España y mirador.'),
    ('Metrocable a Parque Arví', 3, 'Parque Arví',              6.2833000, -75.5005000, 120, 'Senderos ecológicos y mercado campesino.'),
    ('Graffitour Comuna 13', 1, 'Estación San Javier',          6.2563000, -75.6136000, 10, 'Punto de encuentro del recorrido.'),
    ('Graffitour Comuna 13', 2, 'Escaleras Eléctricas',         6.2536000, -75.6185000, 45, 'Escaleras al aire libre rodeadas de murales.'),
    ('Graffitour Comuna 13', 3, 'Mirador Comuna 13',            6.2547000, -75.6197000, 20, 'Vista panorámica del occidente de Medellín.'),
    -- Bogotá
    ('Bogotá Colonial', 1, 'Plaza de Bolívar',                  4.5981000, -74.0760000, 20, 'Corazón político e histórico del país.'),
    ('Bogotá Colonial', 2, 'Museo del Oro',                     4.6018000, -74.0721000, 90, 'La mayor colección de orfebrería prehispánica.'),
    ('Bogotá Colonial', 3, 'Cerro de Monserrate',               4.6058000, -74.0556000, 90, 'Santuario y mirador a 3.152 m de altura.'),
    -- Cartagena
    ('Ciudad Amurallada', 1, 'Torre del Reloj',                10.4228000, -75.5491000, 15, 'Puerta principal de la ciudad amurallada.'),
    ('Ciudad Amurallada', 2, 'Las Bóvedas',                    10.4296000, -75.5468000, 25, 'Antiguos depósitos militares, hoy artesanías.'),
    ('Ciudad Amurallada', 3, 'Castillo San Felipe',            10.4225000, -75.5392000, 60, 'La mayor fortaleza española en América.'),
    -- París
    ('Crucero Histórico por el Sena', 1, 'Embarcadero Torre Eiffel',     48.8592000, 2.2931000, 15, 'Punto de inicio a los pies de la Torre Eiffel.'),
    ('Crucero Histórico por el Sena', 2, 'Muelle del Museo de Orsay',    48.8606000, 2.3265000, 20, 'Avistamiento de la antigua estación de tren.'),
    ('Crucero Histórico por el Sena', 3, 'Isla de la Cité - Notre Dame', 48.8530000, 2.3499000, 25, 'Parada junto a la emblemática catedral.'),
    ('Montmartre a pie', 1, 'Moulin Rouge',                     48.8841000, 2.3322000, 10, 'El cabaret más famoso del mundo.'),
    ('Montmartre a pie', 2, 'Place du Tertre',                  48.8865000, 2.3408000, 30, 'Plaza de los pintores.'),
    ('Montmartre a pie', 3, 'Basílica del Sagrado Corazón',     48.8867000, 2.3431000, 40, 'La vista más alta de París.'),
    -- Barcelona
    ('Ruta Modernista de Gaudí', 1, 'Casa Batlló',              41.3916000, 2.1649000, 45, 'Fachada inspirada en el mar.'),
    ('Ruta Modernista de Gaudí', 2, 'La Pedrera',               41.3954000, 2.1620000, 45, 'Casa Milà y su azotea de chimeneas.'),
    ('Ruta Modernista de Gaudí', 3, 'Sagrada Familia',          41.4036000, 2.1744000, 90, 'Basílica en construcción desde 1882.'),
    ('Ruta Modernista de Gaudí', 4, 'Park Güell',               41.4145000, 2.1527000, 60, 'Parque con mosaicos y vistas de la ciudad.'),
    -- Roma
    ('Roma Imperial', 1, 'Coliseo',                             41.8902000, 12.4922000, 60, 'Anfiteatro del Imperio Romano.'),
    ('Roma Imperial', 2, 'Foro Romano',                         41.8925000, 12.4853000, 60, 'Centro de la vida pública de la antigua Roma.'),
    ('Roma Imperial', 3, 'Fontana di Trevi',                    41.9009000, 12.4833000, 20, 'Lanzar una moneda asegura el regreso.'),
    ('Roma Imperial', 4, 'Panteón',                             41.8986000, 12.4769000, 30, 'Templo con la cúpula de concreto más grande.'),
    -- Venecia
    ('Gran Canal en Góndola', 1, 'Plaza San Marcos',            45.4341000, 12.3388000, 30, 'Basílica y campanario de San Marcos.'),
    ('Gran Canal en Góndola', 2, 'Puente de Rialto',            45.4380000, 12.3359000, 20, 'El puente más antiguo del Gran Canal.'),
    ('Gran Canal en Góndola', 3, 'Ca'' d''Oro',                 45.4406000, 12.3343000, 25, 'Palacio gótico con fachada dorada.'),
    -- Tokio
    ('Tokio Tradicional y Moderno', 1, 'Templo Senso-ji',       35.7148000, 139.7967000, 45, 'El templo más antiguo de Tokio.'),
    ('Tokio Tradicional y Moderno', 2, 'Santuario Meiji',       35.6764000, 139.6993000, 40, 'Santuario sintoísta en medio del bosque.'),
    ('Tokio Tradicional y Moderno', 3, 'Cruce de Shibuya',      35.6595000, 139.7005000, 20, 'El cruce peatonal más concurrido del mundo.'),
    -- Kioto
    ('Templos de Kioto en Bicicleta', 1, 'Kinkaku-ji',          35.0394000, 135.7292000, 40, 'El Pabellón Dorado.'),
    ('Templos de Kioto en Bicicleta', 2, 'Kiyomizu-dera',       34.9949000, 135.7850000, 50, 'Templo con terraza de madera sobre la colina.'),
    ('Templos de Kioto en Bicicleta', 3, 'Fushimi Inari',       34.9671000, 135.7727000, 90, 'Miles de puertas torii de color naranja.'),
    -- Ciudad de México
    ('Centro Histórico y Chapultepec', 1, 'Zócalo',             19.4326000, -99.1332000, 30, 'Plaza de la Constitución.'),
    ('Centro Histórico y Chapultepec', 2, 'Palacio de Bellas Artes', 19.4352000, -99.1412000, 45, 'Joya arquitectónica art nouveau y art déco.'),
    ('Centro Histórico y Chapultepec', 3, 'Castillo de Chapultepec',  19.4204000, -99.1819000, 60, 'Único castillo real de América.'),
    -- Cusco
    ('Valle Sagrado de los Incas', 1, 'Plaza de Armas',         -13.5167000, -71.9787000, 20, 'Centro de la antigua capital inca.'),
    ('Valle Sagrado de los Incas', 2, 'Sacsayhuamán',           -13.5094000, -71.9817000, 60, 'Fortaleza de enormes muros de piedra.'),
    ('Valle Sagrado de los Incas', 3, 'Pisac',                  -13.4232000, -71.8504000, 90, 'Mercado artesanal y terrazas incas.'),
    ('Valle Sagrado de los Incas', 4, 'Ollantaytambo',          -13.2588000, -72.2634000, 90, 'Pueblo inca aún habitado.'),
    -- Nueva York
    ('Manhattan Clásico', 1, 'Times Square',                    40.7580000, -73.9855000, 30, 'Pantallas gigantes y teatros de Broadway.'),
    ('Manhattan Clásico', 2, 'Empire State Building',           40.7484000, -73.9857000, 60, 'Mirador en el piso 86.'),
    ('Manhattan Clásico', 3, 'Battery Park',                    40.7033000, -74.0170000, 30, 'Vista de la Estatua de la Libertad.')
) AS v(ruta, orden, nombre, latitud, longitud, tiempo, descripcion)
JOIN ruta r ON r.nombre = v.ruta
ON CONFLICT DO NOTHING;

COMMIT;

-- Verificación rápida
SELECT 'pais' AS tabla, COUNT(*) FROM pais
UNION ALL SELECT 'tipo', COUNT(*) FROM tipo
UNION ALL SELECT 'ciudad', COUNT(*) FROM ciudad
UNION ALL SELECT 'ruta', COUNT(*) FROM ruta
UNION ALL SELECT 'parada', COUNT(*) FROM parada;
