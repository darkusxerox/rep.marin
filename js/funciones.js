/* Catálogo e imágenes locales */
const CATALOGO_INICIAL = [
  { id: "MST0146", codigoBarras: "MST0146", codParte: "BIM-FUS", nombre: "Bimetal con Fusible Térmico", categoria: "repuestos-refrigeradora", descripcion: "Bimetal de descongelación con fusible térmico integrado para refrigeradora.", precioCosto: 1.75, precioSinItbms: 3.60, precioItbms: 3.85, stock: 15, imagen: "imagenes/prod_MST0146.jpg" },
  { id: "AF0109", codigoBarras: "RLAV-135-03", codParte: "RLAV-135-03", nombre: "Capacitor 12 MFD para Nevera", categoria: "repuestos-refrigeradora", descripcion: "Capacitor de marcha 12 MFD para compresor de refrigeradora.", precioCosto: 1.20, precioSinItbms: 2.47, precioItbms: 2.64, stock: 12, imagen: "imagenes/prod_AF0109.webp" },
  { id: "AF0243", codigoBarras: "RLV-123-00", codParte: "RLV-123-00", nombre: "Kit de Relay Protector 115V", categoria: "repuestos-refrigeradora", descripcion: "Kit completo de relay de arranque y protector térmico 115V para neveras.", precioCosto: 2.60, precioSinItbms: 9.30, precioItbms: 9.95, stock: 18, imagen: "imagenes/prod_AF0243.webp" },
  { id: "AF0264", codigoBarras: "RF-131-86", codParte: "RF-131-86", nombre: "Protector Térmico PTC 110V 1/6HP", categoria: "repuestos-refrigeradora", descripcion: "Protector térmico de sobrecarga PTC 110V para compresores 1/6HP.", precioCosto: 3.30, precioSinItbms: 7.43, precioItbms: 7.95, stock: 14, imagen: "imagenes/prod_AF0264.webp" },
  { id: "AZO00001", codigoBarras: "W10295370A", codParte: "W10295370A", nombre: "Filtro de Agua Nevera Whirlpool", categoria: "repuestos-refrigeradora", descripcion: "Filtro interno compatible con Whirlpool W10295370A y Kenmore 9930.", precioCosto: 10.41, precioSinItbms: 21.45, precioItbms: 22.95, stock: 8, imagen: "imagenes/prod_AZO00001.webp" },
  { id: "RFZ0002", codigoBarras: "R-134-340G", codParte: "R-134-340G", nombre: "Gas Refrigerante R-134a 340g", categoria: "repuestos-refrigeradora", descripcion: "Lata de gas refrigerante R-134a de 340 gramos para refrigeración.", precioCosto: 5.35, precioSinItbms: 11.17, precioItbms: 11.95, stock: 12, imagen: "imagenes/prod_RFZ0002-png.webp" },
  { id: "AF0001", codigoBarras: "RE-104-11", codParte: "RE-104-11", nombre: "Tapa Quemador Sabaf Grande Brillante", categoria: "repuestos-estufa", descripcion: "Tapa superior para quemador Sabaf grande acabado brillante.", precioCosto: 3.50, precioSinItbms: 10.23, precioItbms: 10.95, stock: 20, imagen: "imagenes/prod_AF0001-png.webp" },
  { id: "AF0187", codigoBarras: "RE-103-78", codParte: "RE-103-78", nombre: "Fitin de Estufa Grande", categoria: "repuestos-estufa", descripcion: "Conector / fitin metálico grande para líneas internas de gas.", precioCosto: 2.50, precioSinItbms: 5.14, precioItbms: 5.50, stock: 25, imagen: "imagenes/prod_AF0187.webp" },
  { id: "NST0010", codigoBarras: "NST0010", codParte: "VAL-LARGA", nombre: "Válvula Completa Larga (Fitin, Tubo y Válvula)", categoria: "repuestos-estufa", descripcion: "Ensamble completo con válvula de gas para perilla, tubo y fitin.", precioCosto: 13.48, precioSinItbms: 27.69, precioItbms: 29.63, stock: 10, imagen: "imagenes/prod_NST0010.jpg" },
  { id: "AZA00016", codigoBarras: "223C5477P001", codParte: "223C5477P001", nombre: "Válvula de Gas Mabe para Quemador", categoria: "repuestos-estufa", descripcion: "Válvula original de paso de gas donde acopla el botón de estufa Mabe.", precioCosto: 6, precioSinItbms: 12.10, precioItbms: 12.95, stock: 10, imagen: "imagenes/prod_AZA00016-jpg.webp" },
  { id: "NST0008", codigoBarras: "NST0008", codParte: "PAR-NISATO", nombre: "Parrilla de Estufa Nisato", categoria: "repuestos-estufa", descripcion: "Parrilla metálica resistente al calor para estufa doméstica.", precioCosto: 10, precioSinItbms: 20.54, precioItbms: 21.98, stock: 8, imagen: "imagenes/prod_NST0008-png.webp" },
  { id: "MG00015", codigoBarras: "R-PG", codParte: "R-PG", nombre: "Regulador de Gas con Manguera", categoria: "repuestos-estufa", descripcion: "Kit regulador de baja presión con manguera trenzada para estufa.", precioCosto: 5.50, precioSinItbms: 8.25, precioItbms: 8.83, stock: 15, imagen: "imagenes/prod_MG00015.jpg" },
  { id: "AF0128", codigoBarras: "RLAV-119-12", codParte: "RLAV-119-12", nombre: "Bomba de Agua Universal para Lavadora", categoria: "repuestos-lavadora", descripcion: "Bomba de desagüe universal compatible con lavadoras automáticas y semiautomáticas.", precioCosto: 19.50, precioSinItbms: 40.06, precioItbms: 42.87, stock: 10, imagen: "imagenes/prod_AF0128.webp" },
  { id: "SST0001", codigoBarras: "EBF62754508", codParte: "EBF62754508", nombre: "Presostato (Nivel de Agua) LG Original", categoria: "repuestos-lavadora", descripcion: "Sensor electrónico de nivel de agua original para lavadora LG.", precioCosto: 15, precioSinItbms: 30.82, precioItbms: 32.97, stock: 9, imagen: "imagenes/prod_SST0001.webp" },
  { id: "MLW0003", codigoBarras: "W10780045", codParte: "W910010083", nombre: "Kit Suspensión / Tensores Amarillos", categoria: "repuestos-lavadora", descripcion: "Juego de 4 varillas de suspensión y tensores para lavadora Whirlpool/Maytag.", precioCosto: 22, precioSinItbms: 45.75, precioItbms: 48.95, stock: 8, imagen: "imagenes/prod_MLW0003.webp" },
  { id: "MLW0002", codigoBarras: "W11385745", codParte: "W11385745", nombre: "Tarjeta Electrónica Lavadora Whirlpool (Batman)", categoria: "repuestos-lavadora", descripcion: "Tarjeta principal de control electrónico para lavadoras Whirlpool.", precioCosto: 48, precioSinItbms: 98.61, precioItbms: 105.51, stock: 5, imagen: "imagenes/prod_MLW0002.webp" },
  { id: "MBL0002", codigoBarras: "WW01L01660", codParte: "WW01L01660", nombre: "Switch de Puerta Mabe (Lid Lock)", categoria: "repuestos-lavadora", descripcion: "Interruptor blocapuerta de liberación rápida para lavadora automática Mabe.", precioCosto: 18.28, precioSinItbms: 40.14, precioItbms: 42.95, stock: 20, imagen: "imagenes/prod_MBL0002.webp" },
  { id: "MST0120", codigoBarras: "MST0120", codParte: "TARJ-UNIV", nombre: "Tarjeta de Lavadora Universal", categoria: "repuestos-lavadora", descripcion: "Kit de tarjeta universal con panel y sensor para lavadoras automáticas.", precioCosto: 11.85, precioSinItbms: 24.34, precioItbms: 26.05, stock: 12, imagen: "imagenes/prod_MST0120.webp" },
  { id: "MSW0015", codigoBarras: "279311", codParte: "279311", nombre: "Ignitor para Secadora Whirlpool", categoria: "repuestos-secadora", descripcion: "Encendedor térmico plano (ignitor) para secadoras de gas Whirlpool/Kenmore.", precioCosto: 15, precioSinItbms: 30.82, precioItbms: 32.97, stock: 10, imagen: "imagenes/prod_MSW0015.webp" },
  { id: "MSW0018", codigoBarras: "WP3392519", codParte: "WP3392519", nombre: "Termofusible de Secadora WP3392519", categoria: "repuestos-secadora", descripcion: "Fusible térmico de seguridad contra sobrecalentamiento para secadora.", precioCosto: 2, precioSinItbms: 4.11, precioItbms: 4.40, stock: 30, imagen: "imagenes/prod_MSW0018.webp" },
  { id: "AZA00011", codigoBarras: "DC97-07523A", codParte: "DC97-07523A", nombre: "Ruedas de Tambor Secadora Samsung", categoria: "repuestos-secadora", descripcion: "Rodillos azules de soporte para tambor de secadora Samsung.", precioCosto: 4.40, precioSinItbms: 12.10, precioItbms: 12.95, stock: 16, imagen: "imagenes/prod_AZA00011.jpg" },
  { id: "AZA00012", codigoBarras: "DC96-00882B", codParte: "DC96-00882B", nombre: "Polea Tensora de Correa Secadora Samsung", categoria: "repuestos-secadora", descripcion: "Polea tensora con resorte y tornillo para secadoras Samsung.", precioCosto: 4.40, precioSinItbms: 12.10, precioItbms: 12.95, stock: 12, imagen: "imagenes/prod_AZA00012.webp" },
  { id: "AZA00010", codigoBarras: "6602-001314", codParte: "DC93-00634A", nombre: "Correa de Tambor Secadora Samsung 5PH2337", categoria: "repuestos-secadora", descripcion: "Correa acanalada de transmisión de alta resistencia para secadora.", precioCosto: 4.40, precioSinItbms: 12.10, precioItbms: 12.95, stock: 14, imagen: "imagenes/prod_AZA00010.webp" },
  { id: "MSW0020", codigoBarras: "279834", codParte: "279834", nombre: "Kit de Coils (Bobinas de Válvula de Gas)", categoria: "repuestos-secadora", descripcion: "Par de bobinas (coils) para válvula de gas de secadoras Whirlpool y Maytag.", precioCosto: 8, precioSinItbms: 16.44, precioItbms: 17.59, stock: 11, imagen: "imagenes/prod_MSW0020.webp" },
  { id: "CB00060", codigoBarras: "SL-QPC003-15W", codParte: "SL-QPC003-15W", nombre: "Foco LED 15W para Casa (Pack x2)", categoria: "ferreteria", descripcion: "Paquete de 2 bombillos LED luz blanca 15W de bajo consumo.", precioCosto: 2.90, precioSinItbms: 4.35, precioItbms: 4.65, stock: 24, imagen: "imagenes/prod_CB00060.webp" },
  { id: "HRT0115", codigoBarras: "14272504", codParte: "14272504", nombre: "Destornillador Torx T-25 x 5 pulgadas (y línea Phillips/Plano)", categoria: "ferreteria", descripcion: "Destornillador punta magnética Torx profesional para línea blanca.", precioCosto: 2.89, precioSinItbms: 4.44, precioItbms: 4.75, stock: 15, imagen: "imagenes/prod_HRT0115.webp" },
  { id: "AB0076", codigoBarras: "E33230", codParte: "E33230", nombre: "Extensión Eléctrica Gruesa Azul 15 pies", categoria: "ferreteria", descripcion: "Extensión eléctrica de uso rudo con recubrimiento grueso aislante.", precioCosto: 13.95, precioSinItbms: 21.03, precioItbms: 22.50, stock: 10, imagen: "imagenes/prod_AB0076-png.webp" },
  { id: "HRT0134", codigoBarras: "MXL16023", codParte: "MXL16023", nombre: "Lubricante Penetrante Aflojatodo (Tipo WD40/WB50)", categoria: "ferreteria", descripcion: "Spray penetrante anticorrosivo para tuercas y ejes oxidados.", precioCosto: 3.13, precioSinItbms: 5.37, precioItbms: 5.75, stock: 20, imagen: "imagenes/prod_HRT0134.webp" },
  { id: "FERT0020", codigoBarras: "H106", codParte: "H106", nombre: "Alicate de Corte Diagonal 8 pulgadas / Pinzas", categoria: "ferreteria", descripcion: "Alicate de acero templado con mango aislado antideslizante.", precioCosto: 2.65, precioSinItbms: 3.97, precioItbms: 4.25, stock: 18, imagen: "imagenes/prod_FERT0020-jpg.webp" },
  { id: "TPR0076", codigoBarras: "12755", codParte: "12755", nombre: "Broca para Concreto 1/4 x 6 pulgadas Truper", categoria: "ferreteria", descripcion: "Broca con punta de carburo de tungsteno para concreto y mampostería.", precioCosto: .67, precioSinItbms: 1.40, precioItbms: 1.50, stock: 30, imagen: "imagenes/prod_TPR0076.webp" },
  { id: "MBL0220", codigoBarras: "EMA5105SNO", codParte: "EMA5105SNO", nombre: "Estufa Mabe Gas 20 pulgadas 4 Quemadores Negra", categoria: "equipos", descripcion: "Cocina Mabe 4 quemadores estándar, 2 parrillas de fundición y cubierta inox.", precioCosto: 82.60, precioSinItbms: 150.42, precioItbms: 160.95, stock: 20, imagen: "imagenes/prod_MBL0220.webp" },
  { id: "MBL0229", codigoBarras: "EM7651BFINO", codParte: "EM7651BFINO", nombre: "Estufa Mabe 30 pulgadas 6 Quemadores Acero Inox", categoria: "equipos", descripcion: "Estufa Mabe 6 quemadores (Fast Cook + Jumbo), comal, parrillas fundición y encendido electrónico.", precioCosto: 245, precioSinItbms: 503.33, precioItbms: 538.56, stock: 3, imagen: "imagenes/prod_MBL0229.webp" },
  { id: "EH00008", codigoBarras: "EH00008", codParte: "REV-4LL", nombre: "Reverbero Industrial 4 Vueltas / 4 Llaves Doble", categoria: "equipos", descripcion: "Estufa reverbero comercial de alta potencia (disponible en 2, 3 y 4 llaves).", precioCosto: 112.35, precioSinItbms: 168.52, precioItbms: 180.32, stock: 6, imagen: "imagenes/prod_EH00008.webp" },
  { id: "AF0035", codigoBarras: "M-100", codParte: "M-100", nombre: "Máquina de Moler Maíz Corona", categoria: "equipos", descripcion: "Molino manual de hierro fundido para maíz, granos y cereales.", precioCosto: 23.25, precioSinItbms: 44.81, precioItbms: 47.95, stock: 8, imagen: "imagenes/prod_AF0035.webp" },
  { id: "AF0189", codigoBarras: "M-135", codParte: "M-135", nombre: "Máquina Moledora de Carne y Embutidora", categoria: "equipos", descripcion: "Moledora de carne resistente (compatible con embudos embutidores de chorizo).", precioCosto: 25.95, precioSinItbms: 53.31, precioItbms: 57.04, stock: 6, imagen: "imagenes/prod_AF0189.webp" },
  { id: "MBL0232", codigoBarras: "LMDX8124HBAB0", codParte: "LMDX8124HBAB0", nombre: "Lavadora Mabe Doble Tina 18 KG", categoria: "equipos", descripcion: "Lavadora semiautomática Mabe de gran capacidad 18 KG con centrifugado rápido.", precioCosto: 165, precioSinItbms: 338.98, precioItbms: 362.70, stock: 4, imagen: "imagenes/prod_MBL0232.webp" },

  { id: "MST0069", codigoBarras: "MST0069", codParte: "Motor Fan 12V", nombre: "Motor Fan 12V para Refrigeradora", categoria: "repuestos-refrigeradora", descripcion: "Motor ventilador de 12 V para el sistema de refrigeración.", marca: "MSTAR", precioCosto: 13.91, precioSinItbms: 28.576704, precioItbms: 30.57707328, stock: 12, imagen: "imagenes/prod_MST0069.webp" },
  { id: "MST0092", codigoBarras: "MST0092", codParte: "Bimetal sencillo", nombre: "Bimetal de Descongelación Sencillo", categoria: "repuestos-refrigeradora", descripcion: "Bimetal para control de descongelación de refrigeradora.", marca: "MSTAR", precioCosto: 2.50, precioSinItbms: 6.45, precioItbms: 6.9015, stock: 12, imagen: "imagenes/prod_MST0092.jpg" },
  { id: "MST0116", codigoBarras: "MST0116", codParte: "Filtro soldable", nombre: "Filtro Soldable para Refrigeración", categoria: "repuestos-refrigeradora", descripcion: "Filtro soldable para líneas de refrigeración.", marca: "MSTAR", precioCosto: 1.56, precioSinItbms: 3.27, precioItbms: 3.4989, stock: 12, imagen: "imagenes/prod_MST0116.webp" },
  { id: "MST0122", codigoBarras: "MST0122", codParte: "Switch puerta", nombre: "Switch de Puerta para Refrigeradora", categoria: "repuestos-refrigeradora", descripcion: "Interruptor de puerta para iluminación y control de refrigeradora.", marca: "MSTAR", precioCosto: 2.68, precioSinItbms: 5.505792, precioItbms: 5.89119744, stock: 12, imagen: "imagenes/prod_MST0122.webp" },
  { id: "MST0123", codigoBarras: "MST0123", codParte: "W10613606", nombre: "Protector Relay y Capacitor W10613606", categoria: "repuestos-refrigeradora", descripcion: "Conjunto de protector, relay y capacitor para refrigeradora.", marca: "MSTAR", precioCosto: 7.49, precioSinItbms: 15.387456, precioItbms: 16.46457792, stock: 12, imagen: "imagenes/prod_MST0123.webp" },
  { id: "MST0124", codigoBarras: "MST0124", codParte: "WR09X10107", nombre: "Protector Relay y Capacitor WR09X10107", categoria: "repuestos-refrigeradora", descripcion: "Conjunto de protector, relay y capacitor para refrigeradora.", marca: "MSTAR", precioCosto: 7, precioSinItbms: 14.91, precioItbms: 15.9537, stock: 12, imagen: "imagenes/prod_MST0124.webp" },
  { id: "MST0134", codigoBarras: "MST0134", codParte: "Caucho universal", nombre: "Caucho Universal para Puerta de Nevera", categoria: "repuestos-refrigeradora", descripcion: "Empaque de caucho universal para puerta de refrigeradora.", marca: "MSTAR", precioCosto: 10, precioSinItbms: 22.38, precioItbms: 23.9466, stock: 12, imagen: "imagenes/prod_MST0134.webp" },
  { id: "MST0155", codigoBarras: "MST0155", codParte: "DA97-15765A", nombre: "Motor Fan Samsung DA97-15765A", categoria: "repuestos-refrigeradora", descripcion: "Motor ventilador para refrigeradora Samsung.", marca: "Samsung", precioCosto: 28, precioSinItbms: 57.5232, precioItbms: 61.549824, stock: 12, imagen: "imagenes/prod_MST0155.jpg" },
  { id: "MST0204", codigoBarras: "MST0204", codParte: "Relay overload LG", nombre: "Relay Overload para Refrigeradora LG", categoria: "repuestos-refrigeradora", descripcion: "Relay de sobrecarga para compresor de refrigeradora LG.", marca: "LG", precioCosto: 2.25, precioSinItbms: 4.6224, precioItbms: 4.945968, stock: 12, imagen: "imagenes/prod_MST0204.webp" },

  { id: "AF0002", codigoBarras: "AF0002", codParte: "RE-104-110", nombre: "Tapa Sabaf Mediana Brillante", categoria: "repuestos-estufa", descripcion: "Tapa mediana de quemador Sabaf con acabado brillante.", marca: "Sabaf", precioCosto: 2.94, precioSinItbms: 6.039936, precioItbms: 6.46273152, stock: 3, imagen: "imagenes/prod_AF0002.jpg" },
  { id: "AF0003", codigoBarras: "AF0003", codParte: "RE-104-09E", nombre: "Tapa Quemador Sabaf Chico 5.5 cm", categoria: "repuestos-estufa", descripcion: "Tapa chica para quemador Sabaf, con empaque.", marca: "Sabaf", precioCosto: 2.50, precioSinItbms: 5.56, precioItbms: 5.9492, stock: 62, imagen: "imagenes/prod_AF0003.webp" },
  { id: "AF0177", codigoBarras: "AF0177", codParte: "RE-104-10MM", nombre: "Tapa Sabaf Mediana Mate", categoria: "repuestos-estufa", descripcion: "Tapa mediana mate para quemador Sabaf.", marca: "Sabaf", precioCosto: 2.75, precioSinItbms: 7.43, precioItbms: 7.9501, stock: 1, imagen: "imagenes/prod_AF0177.webp" },
  { id: "AF0179", codigoBarras: "AF0179", codParte: "RE-103-04", nombre: "Quemador Nisato Grande", categoria: "repuestos-estufa", descripcion: "Quemador grande para estufa Nisato.", marca: "Nisato", precioCosto: 2.75, precioSinItbms: 5.6496, precioItbms: 6.045072, stock: 1, imagen: "imagenes/prod_AF0179.webp" },
  { id: "AF0180", codigoBarras: "AF0180", codParte: "RE-103-03", nombre: "Quemador Nisato Chico", categoria: "repuestos-estufa", descripcion: "Quemador chico para estufa Nisato.", marca: "Nisato", precioCosto: 2.75, precioSinItbms: 5.6496, precioItbms: 6.045072, stock: 1, imagen: "imagenes/prod_AF0180.webp" },
  { id: "AF0181", codigoBarras: "AF0181", codParte: "RE-104-12A", nombre: "Aro Sabaf Triple", categoria: "repuestos-estufa", descripcion: "Aro triple para quemador Sabaf.", marca: "Sabaf", precioCosto: 3.90, precioSinItbms: 8.36, precioItbms: 8.9452, stock: 1, imagen: "imagenes/prod_AF0181.webp" },
  { id: "AF0182", codigoBarras: "AF0182", codParte: "RE-104-12C", nombre: "Tapa Curva Sabaf Triple", categoria: "repuestos-estufa", descripcion: "Tapa curva para quemador Sabaf triple.", marca: "Sabaf", precioCosto: 3.90, precioSinItbms: 8.01216, precioItbms: 8.5730112, stock: 1, imagen: "imagenes/prod_AF0182.webp" },
  { id: "NST0003", codigoBarras: "NST0003", codParte: "ESTEMP032", nombre: "Base Triple Llama Nisato", categoria: "repuestos-estufa", descripcion: "Base de quemador de triple llama para estufa Nisato.", marca: "Nisato", precioCosto: 16.02, precioSinItbms: 32.911488, precioItbms: 35.21529216, stock: 6, imagen: "imagenes/prod_NST0003.webp" },
  { id: "NST0004", codigoBarras: "NST0004", codParte: "9SVCTVC46", nombre: "Tapa Dorada Mediana Nisato", categoria: "repuestos-estufa", descripcion: "Tapa dorada mediana para quemador Nisato.", marca: "Nisato", precioCosto: 3, precioSinItbms: 6.1632, precioItbms: 6.594624, stock: 62, imagen: "imagenes/prod_NST0004.webp" },

  { id: "AZA00003", codigoBarras: "AZA00003", codParte: "WM3050CW / WM3075CW / WM3080CW / WM3085CW", nombre: "Cerradura para Lavadora Frontal LG", categoria: "repuestos-lavadora", descripcion: "Cerradura de puerta para lavadora frontal LG.", marca: "LG", precioCosto: 6.99, precioSinItbms: 17.71, precioItbms: 18.9497, stock: 3, imagen: "imagenes/prod_AZA00003.webp" },
  { id: "AZA00004", codigoBarras: "AZA00004", codParte: "DC66-00650C", nombre: "Suspensión para Lavadora Frontal Samsung", categoria: "repuestos-lavadora", descripcion: "Kit de suspensión para lavadora frontal Samsung.", marca: "Samsung", precioCosto: 19.99, precioSinItbms: 42.94, precioItbms: 45.9458, stock: 6, imagen: "imagenes/prod_AZA00004.webp" },
  { id: "AF0122", codigoBarras: "AF0122", codParte: "RLAV-145-01", nombre: "Presostato con Manguera Samsung", categoria: "repuestos-lavadora", descripcion: "Presostato con manguera para lavadora Samsung.", marca: "Samsung", precioCosto: 5, precioSinItbms: 14.91, precioItbms: 15.9537, stock: 57, imagen: "imagenes/prod_AF0122.jpg" },
  { id: "MBL0001", codigoBarras: "MBL0001", codParte: "WW03F00060", nombre: "Polea Ensamble de Lavadora Mabe", categoria: "repuestos-lavadora", descripcion: "Polea de ensamble para lavadora Mabe.", marca: "Mabe", precioCosto: 13.04, precioSinItbms: 26.87, precioItbms: 28.7509, stock: 3, imagen: "imagenes/prod_MBL0001.webp" },
  { id: "MST0061", codigoBarras: "MST0061", codParte: "Motor drive / actuador", nombre: "Motor Drive y Actuador para Lavadora", categoria: "repuestos-lavadora", descripcion: "Motor drive y actuador para lavadora Frigidaire.", marca: "Frigidaire", precioCosto: 11, precioSinItbms: 24.25, precioItbms: 25.9475, stock: 12, imagen: "imagenes/prod_MST0061.webp" },
  { id: "MST0070", codigoBarras: "MST0070", codParte: "Bomba Samsung", nombre: "Bomba de Drenaje Samsung", categoria: "repuestos-lavadora", descripcion: "Bomba de drenaje para lavadora Samsung.", marca: "Samsung", precioCosto: 12.84, precioSinItbms: 28.04, precioItbms: 30.0028, stock: 12, imagen: "imagenes/prod_MST0070.webp" },
  { id: "MST0071", codigoBarras: "MST0071", codParte: "Bomba LG", nombre: "Bomba de Drenaje LG", categoria: "repuestos-lavadora", descripcion: "Bomba de drenaje para lavadora LG.", marca: "LG", precioCosto: 12.50, precioSinItbms: 25.68, precioItbms: 27.4776, stock: 12, imagen: "imagenes/prod_MST0071.jpg" },
  { id: "MST0087", codigoBarras: "MST0087", codParte: "A-396-1", nombre: "Presostato Nisato A-396-1", categoria: "repuestos-lavadora", descripcion: "Presostato para control de nivel de agua en lavadora Nisato.", marca: "Nisato", precioCosto: 5, precioSinItbms: 10.272, precioItbms: 10.99104, stock: 12, imagen: "imagenes/prod_MST0087.webp" },
  { id: "SST0002", codigoBarras: "SST0002", codParte: "5250FA1731Q", nombre: "Motor Drain LG", categoria: "repuestos-lavadora", descripcion: "Motor de drenaje para lavadora LG.", marca: "LG", precioCosto: 30, precioSinItbms: 61.632, precioItbms: 65.94624, stock: 20, imagen: "imagenes/prod_SST0002.webp" },

  { id: "AF0112", codigoBarras: "AF0112", codParte: "RLAV-105-01", nombre: "Switch de Puerta para Secadora Whirlpool", categoria: "repuestos-secadora", descripcion: "Switch de puerta de tres cables para secadora Whirlpool.", marca: "Whirlpool", precioCosto: 3, precioSinItbms: 6.1632, precioItbms: 6.594624, stock: 60, imagen: "imagenes/prod_AF0112.webp" },
  { id: "AF0145", codigoBarras: "AF0145", codParte: "RLAV-106-80", nombre: "Filtro Atrapapelusa para Secadora", categoria: "repuestos-secadora", descripcion: "Filtro atrapapelusa para secadora de 1.50 metros.", marca: "BETA", precioCosto: 7, precioSinItbms: 14.3808, precioItbms: 15.387456, stock: 24, imagen: "imagenes/prod_AF0145.jpg" },
  { id: "AF0146", codigoBarras: "AF0146", codParte: "RLAV-110-50", nombre: "Perilla Gris para Secadora Mabe", categoria: "repuestos-secadora", descripcion: "Perilla gris para secadora Mabe.", marca: "Mabe", precioCosto: 3.60, precioSinItbms: 7.39584, precioItbms: 7.9135488, stock: 24, imagen: "imagenes/prod_AF0146.webp" },
  { id: "AF0147", codigoBarras: "AF0147", codParte: "RLAV-113-50", nombre: "Polea para Secadora Whirlpool", categoria: "repuestos-secadora", descripcion: "Polea para sistema de transmisión de secadora Whirlpool.", marca: "Whirlpool", precioCosto: 2.75, precioSinItbms: 5.6496, precioItbms: 6.045072, stock: 1, imagen: "imagenes/prod_AF0147.jpg" },
  { id: "MST0163", codigoBarras: "MST0163", codParte: "3204267", nombre: "Sensor de Secadora 3204267", categoria: "repuestos-secadora", descripcion: "Sensor para secadora identificado con el código 3204267.", marca: "MSTAR", precioCosto: 4.50, precioSinItbms: 9.2448, precioItbms: 9.891936, stock: 12, imagen: "imagenes/prod_MST0163.webp" },
  { id: "MST0207", codigoBarras: "MST0207", codParte: "W10185981", nombre: "Timer de Secadora Whirlpool W10185981", categoria: "repuestos-secadora", descripcion: "Temporizador para secadora Whirlpool.", marca: "Whirlpool", precioCosto: 28, precioSinItbms: 57.5232, precioItbms: 61.549824, stock: 12, imagen: "imagenes/prod_MST0207.webp" },
  { id: "MST0208", codigoBarras: "MST0208", codParte: "30001A", nombre: "Ignitor para Secadora Mabe 30001A", categoria: "repuestos-secadora", descripcion: "Ignitor para secadora Mabe.", marca: "Mabe", precioCosto: 25, precioSinItbms: 51.36, precioItbms: 54.9552, stock: 12, imagen: "imagenes/prod_MST0208.webp" },
  { id: "MST0255", codigoBarras: "MST0255", codParte: "Filtro LG", nombre: "Filtro para Secadora LG", categoria: "repuestos-secadora", descripcion: "Filtro para secadora LG.", marca: "LG", precioCosto: 5.50, precioSinItbms: 11.2992, precioItbms: 12.090144, stock: 12, imagen: "imagenes/prod_MST0255.webp" },
  { id: "MST0256", codigoBarras: "MST0256", codParte: "Resistencia Whirlpool", nombre: "Resistencia para Secadora Whirlpool", categoria: "repuestos-secadora", descripcion: "Resistencia para secadora Whirlpool.", marca: "Whirlpool", precioCosto: 9, precioSinItbms: 18.4896, precioItbms: 19.783872, stock: 12, imagen: "imagenes/prod_MST0256.webp" },

  { id: "TPR0000", codigoBarras: "TPR0000", codParte: "103358", nombre: "Llave para Bloqueo 1/4 pulgada", categoria: "ferreteria", descripcion: "Llave para bloqueo de 1/4 de pulgada.", marca: "95-24", precioCosto: 1.90, precioSinItbms: 2.85, precioItbms: 3.0495, stock: 36, imagen: "imagenes/prod_TPR0000.webp" },
  { id: "AB0001", codigoBarras: "AB0001", codParte: "H0182220", nombre: "Socket Best Value 3/8 8 mm", categoria: "ferreteria", descripcion: "Dado socket de 3/8 y 8 mm.", marca: "Best Value", precioCosto: 0.42, precioSinItbms: 0.63, precioItbms: 0.6741, stock: 36, imagen: "imagenes/prod_AB0001.jpg" },
  { id: "FERT0006", codigoBarras: "FERT0006", codParte: "H052", nombre: "Juego de Llaves L Bola x 9 piezas", categoria: "ferreteria", descripcion: "Juego de nueve llaves L con punta de bola.", marca: "FERRE TOOLS", precioCosto: 2.95, precioSinItbms: 4.44, precioItbms: 4.7508, stock: 6, imagen: "imagenes/prod_FERT0006.webp" },
  { id: "FERT0007", codigoBarras: "FERT0007", codParte: "H054", nombre: "Juego Extractor de Tornillos x 5 piezas", categoria: "ferreteria", descripcion: "Juego de cinco extractores de tornillos.", marca: "FERRE TOOLS", precioCosto: 1.65, precioSinItbms: 2.475, precioItbms: 2.64825, stock: 6, imagen: "imagenes/prod_FERT0007.webp" },
  { id: "MAYFA0000", codigoBarras: "MAYFA0000", codParte: "20560-82", nombre: "Pinza Pelacables", categoria: "ferreteria", descripcion: "Pinza para pelar cable.", marca: "MFA FERRE AUTO", precioCosto: 2.49, precioSinItbms: 5.115456, precioItbms: 5.47353792, stock: 3, imagen: "imagenes/prod_MAYFA0000.webp" },
  { id: "MAYFA0014", codigoBarras: "MAYFA0014", codParte: "24.96-099", nombre: "Dado 6 Puntas 11 mm Mando 1/4", categoria: "ferreteria", descripcion: "Dado de seis puntas de 11 mm para mando de 1/4.", marca: "MFA FERRE AUTO", precioCosto: 1.99, precioSinItbms: 4.63, precioItbms: 4.9541, stock: 6, imagen: "imagenes/prod_MAYFA0014.webp" },
  { id: "MAYFA0015", codigoBarras: "MAYFA0015", codParte: "24.96-029", nombre: "Dado 7/16 Mando 1/4", categoria: "ferreteria", descripcion: "Dado de 7/16 para mando de 1/4.", marca: "MFA FERRE AUTO", precioCosto: 0.82, precioSinItbms: 1.82, precioItbms: 1.9474, stock: 6, imagen: "imagenes/prod_MAYFA0015.webp" },
  { id: "MAYFA0016", codigoBarras: "MAYFA0016", codParte: "24.96-097", nombre: "Dado 6 Puntas 9 mm Mando 1/4", categoria: "ferreteria", descripcion: "Dado de seis puntas de 9 mm para mando de 1/4.", marca: "MFA FERRE AUTO", precioCosto: 1.98, precioSinItbms: 4.63, precioItbms: 4.9541, stock: 6, imagen: "imagenes/prod_MAYFA0016.webp" },
  { id: "MAYFA0017", codigoBarras: "MAYFA0017", codParte: "24.96-098", nombre: "Dado 6 Puntas 10 mm Mando 1/4", categoria: "ferreteria", descripcion: "Dado de seis puntas de 10 mm para mando de 1/4.", marca: "MFA FERRE AUTO", precioCosto: 1.99, precioSinItbms: 4.63, precioItbms: 4.9541, stock: 6, imagen: "imagenes/prod_MAYFA0017.webp" },

  { id: "MBL0221", codigoBarras: "EMA5110SGO", codParte: "EMA5110SGO", nombre: "Cocina Mabe Gas 20 pulgadas Silver", categoria: "equipos", descripcion: "Cocina Mabe a gas de 20 pulgadas, cuatro quemadores y encendido manual.", marca: "Mabe", precioCosto: 95.20, precioSinItbms: 159.77, precioItbms: 170.9539, stock: 5, imagen: "imagenes/prod_MBL0221.webp" },
  { id: "MBL0222", codigoBarras: "EMH7602JBSO", codParte: "EMH7602JBSO", nombre: "Estufa Mabe Gas 30 pulgadas Black Slate", categoria: "equipos", descripcion: "Estufa Mabe a gas de 30 pulgadas, parrillas de fundición y encendido electrónico.", marca: "Mabe", precioCosto: 334.80, precioSinItbms: 426.12, precioItbms: 455.9484, stock: 2, imagen: "imagenes/prod_MBL0222.jpg" },
  { id: "MBL0223", codigoBarras: "EM7670CFIX2", codParte: "EM7670CFIX2", nombre: "Estufa Mabe Gas 30 pulgadas Inox", categoria: "equipos", descripcion: "Estufa Mabe a gas de 30 pulgadas, acabado inox, parrillas de fundición y encendido electrónico.", marca: "Mabe", precioCosto: 302.10, precioSinItbms: 350.42, precioItbms: 374.9494, stock: 6, imagen: "imagenes/prod_MBL0223.webp" },
  { id: "MBL0225", codigoBarras: "EMA5105SN1", codParte: "EMA5105SN1", nombre: "Estufa Mabe Gas 20 pulgadas Negra con Luz", categoria: "equipos", descripcion: "Estufa Mabe negra de 20 pulgadas, encendido manual y luz en horno.", marca: "Mabe", precioCosto: 84, precioSinItbms: 162.57, precioItbms: 173.9499, stock: 19, imagen: "imagenes/prod_MBL0225.webp" },
  { id: "MBL0226", codigoBarras: "EMA51105G1", codParte: "EMA51105G1", nombre: "Estufa Mabe Gas 20 pulgadas Silver Electrónica", categoria: "equipos", descripcion: "Estufa Mabe Silver de 20 pulgadas, encendido electrónico y luz en horno.", marca: "Mabe", precioCosto: 96, precioSinItbms: 197.2224, precioItbms: 211.027968, stock: 10, imagen: "imagenes/prod_MBL0226.webp" },
  { id: "MBL0227", codigoBarras: "EMA6030SG1", codParte: "EMA6030SG1", nombre: "Estufa Mabe Gas 24 pulgadas Silver", categoria: "equipos", descripcion: "Estufa Mabe Silver de 24 pulgadas, encendido electrónico y luz en horno.", marca: "Mabe", precioCosto: 188.10, precioSinItbms: 250.42, precioItbms: 267.9494, stock: 4, imagen: "imagenes/prod_MBL0227.webp" },
  { id: "MBL0228", codigoBarras: "FKGN30C3FYI", codParte: "FKGN30C3FYI", nombre: "Estufa Frigidaire Gas 30 pulgadas Inox", categoria: "equipos", descripcion: "Estufa Frigidaire a gas de 30 pulgadas, parrillas de fundición y tapa de vidrio.", marca: "Frigidaire", precioCosto: 285, precioSinItbms: 329.86, precioItbms: 352.9502, stock: 1, imagen: "imagenes/prod_MBL0228.webp" },
  { id: "SEL0001", codigoBarras: "7453068243590", codParte: "7453068243590", nombre: "Vaporera", categoria: "equipos", descripcion: "Vaporera para preparación comercial de alimentos.", marca: "SELECTO", precioCosto: 19, precioSinItbms: 39.0336, precioItbms: 41.765952, stock: 3, imagen: "imagenes/prod_SEL0001.webp" },
  { id: "SEL0002", codigoBarras: "8900000000753", codParte: "8900000000753", nombre: "Mesa Inoxidable con Estufa 31A", categoria: "equipos", descripcion: "Mesa inoxidable con estufa modelo 31A, medida 80 x 120 x 50.", marca: "SELECTO", precioCosto: 115, precioSinItbms: 236.256, precioItbms: 252.79392, stock: 20, imagen: "imagenes/prod_SEL0002.webp" }
];

CATALOGO_INICIAL.find(p => p.id === "HRT0115").nombre = 'Destornillador Torx T-25 x 5" (y línea Phillips/Plano)';

CATALOGO_INICIAL.find(p => p.id === "FERT0020").nombre = 'Alicate de Corte Diagonal 8" / Pinzas';

CATALOGO_INICIAL.find(p => p.id === "TPR0076").nombre = 'Broca para Concreto 1/4" x 6" Truper';

CATALOGO_INICIAL.find(p => p.id === "MBL0220").nombre = 'Estufa Mabe Gas 20" 4 Quemadores Negra';

CATALOGO_INICIAL.find(p => p.id === "MBL0229").nombre = 'Estufa Mabe 30" 6 Quemadores Acero Inox';

const VERSION_IMAGENES_INVENTARIO = "v4-webp-optimizadas";
const VERSION_CATALOGO_INVENTARIO = "v3.0.0";
const IDS_AMPLIACION_CATALOGO = new Set(CATALOGO_INICIAL.slice(36).map(p => p.id));
const RUTAS_IMAGENES_CORRECTAS = {
  "MST0146": "imagenes/prod_MST0146.jpg",
  "AF0109": "imagenes/prod_AF0109.webp",
  "AF0243": "imagenes/prod_AF0243.webp",
  "AF0264": "imagenes/prod_AF0264.webp",
  "AZO00001": "imagenes/prod_AZO00001.webp",
  "RFZ0002": "imagenes/prod_RFZ0002-png.webp",
  "AF0001": "imagenes/prod_AF0001-png.webp",
  "AF0187": "imagenes/prod_AF0187.webp",
  "NST0010": "imagenes/prod_NST0010.jpg",
  "AZA00016": "imagenes/prod_AZA00016-jpg.webp",
  "NST0008": "imagenes/prod_NST0008-png.webp",
  "MG00015": "imagenes/prod_MG00015.jpg",
  "AF0128": "imagenes/prod_AF0128.webp",
  "SST0001": "imagenes/prod_SST0001.webp",
  "MLW0003": "imagenes/prod_MLW0003.webp",
  "MLW0002": "imagenes/prod_MLW0002.webp",
  "MBL0002": "imagenes/prod_MBL0002.webp",
  "MST0120": "imagenes/prod_MST0120.webp",
  "MSW0015": "imagenes/prod_MSW0015.webp",
  "MSW0018": "imagenes/prod_MSW0018.webp",
  "AZA00011": "imagenes/prod_AZA00011.jpg",
  "AZA00012": "imagenes/prod_AZA00012.webp",
  "AZA00010": "imagenes/prod_AZA00010.webp",
  "MSW0020": "imagenes/prod_MSW0020.webp",
  "CB00060": "imagenes/prod_CB00060.webp",
  "HRT0115": "imagenes/prod_HRT0115.webp",
  "AB0076": "imagenes/prod_AB0076-png.webp",
  "HRT0134": "imagenes/prod_HRT0134.webp",
  "FERT0020": "imagenes/prod_FERT0020-jpg.webp",
  "TPR0076": "imagenes/prod_TPR0076.webp",
  "MBL0220": "imagenes/prod_MBL0220.webp",
  "MBL0229": "imagenes/prod_MBL0229.webp",
  "EH00008": "imagenes/prod_EH00008.webp",
  "AF0035": "imagenes/prod_AF0035.webp",
  "AF0189": "imagenes/prod_AF0189.webp",
  "MBL0232": "imagenes/prod_MBL0232.webp",
  "MST0069": "imagenes/prod_MST0069.webp",
  "MST0092": "imagenes/prod_MST0092.jpg",
  "MST0116": "imagenes/prod_MST0116.webp",
  "MST0122": "imagenes/prod_MST0122.webp",
  "MST0123": "imagenes/prod_MST0123.webp",
  "MST0124": "imagenes/prod_MST0124.webp",
  "MST0134": "imagenes/prod_MST0134.webp",
  "MST0155": "imagenes/prod_MST0155.jpg",
  "MST0204": "imagenes/prod_MST0204.webp",
  "AF0002": "imagenes/prod_AF0002.jpg",
  "AF0003": "imagenes/prod_AF0003.webp",
  "AF0177": "imagenes/prod_AF0177.webp",
  "AF0179": "imagenes/prod_AF0179.webp",
  "AF0180": "imagenes/prod_AF0180.webp",
  "AF0181": "imagenes/prod_AF0181.webp",
  "AF0182": "imagenes/prod_AF0182.webp",
  "NST0003": "imagenes/prod_NST0003.webp",
  "NST0004": "imagenes/prod_NST0004.webp",
  "AZA00003": "imagenes/prod_AZA00003.webp",
  "AZA00004": "imagenes/prod_AZA00004.webp",
  "AF0122": "imagenes/prod_AF0122.jpg",
  "MBL0001": "imagenes/prod_MBL0001.webp",
  "MST0061": "imagenes/prod_MST0061.webp",
  "MST0070": "imagenes/prod_MST0070.webp",
  "MST0071": "imagenes/prod_MST0071.jpg",
  "MST0087": "imagenes/prod_MST0087.webp",
  "SST0002": "imagenes/prod_SST0002.webp",
  "AF0112": "imagenes/prod_AF0112.webp",
  "AF0145": "imagenes/prod_AF0145.jpg",
  "AF0146": "imagenes/prod_AF0146.webp",
  "AF0147": "imagenes/prod_AF0147.jpg",
  "MST0163": "imagenes/prod_MST0163.webp",
  "MST0207": "imagenes/prod_MST0207.webp",
  "MST0208": "imagenes/prod_MST0208.webp",
  "MST0255": "imagenes/prod_MST0255.webp",
  "MST0256": "imagenes/prod_MST0256.webp",
  "TPR0000": "imagenes/prod_TPR0000.webp",
  "AB0001": "imagenes/prod_AB0001.jpg",
  "FERT0006": "imagenes/prod_FERT0006.webp",
  "FERT0007": "imagenes/prod_FERT0007.webp",
  "MAYFA0000": "imagenes/prod_MAYFA0000.webp",
  "MAYFA0014": "imagenes/prod_MAYFA0014.webp",
  "MAYFA0015": "imagenes/prod_MAYFA0015.webp",
  "MAYFA0016": "imagenes/prod_MAYFA0016.webp",
  "MAYFA0017": "imagenes/prod_MAYFA0017.webp",
  "MBL0221": "imagenes/prod_MBL0221.webp",
  "MBL0222": "imagenes/prod_MBL0222.jpg",
  "MBL0223": "imagenes/prod_MBL0223.webp",
  "MBL0225": "imagenes/prod_MBL0225.webp",
  "MBL0226": "imagenes/prod_MBL0226.webp",
  "MBL0227": "imagenes/prod_MBL0227.webp",
  "MBL0228": "imagenes/prod_MBL0228.webp",
  "SEL0001": "imagenes/prod_SEL0001.webp",
  "SEL0002": "imagenes/prod_SEL0002.webp"
};
const RUTAS_IMAGENES_LEGADAS = {
  "imagenes/iconos/buscador.png": "imagenes/iconos/buscador.webp",
  "imagenes/iconos/carrito-agregado.png": "imagenes/iconos/carrito-agregado.webp",
  "imagenes/iconos/carrito-agregar.png": "imagenes/iconos/carrito-agregar.webp",
  "imagenes/iconos/carrito-lleno.png": "imagenes/iconos/carrito-lleno.webp",
  "imagenes/iconos/carrito-vacio.png": "imagenes/iconos/carrito-vacio.webp",
  "imagenes/iconos/carrito.png": "imagenes/iconos/carrito.webp",
  "imagenes/iconos/correo.png": "imagenes/iconos/correo.webp",
  "imagenes/iconos/deseos.png": "imagenes/iconos/deseos.webp",
  "imagenes/iconos/drija.png": "imagenes/iconos/drija.webp",
  "imagenes/iconos/entrega.png": "imagenes/iconos/entrega.webp",
  "imagenes/iconos/estufa.png": "imagenes/iconos/estufa.webp",
  "imagenes/iconos/favoritos.png": "imagenes/iconos/favoritos.webp",
  "imagenes/iconos/ferreteria.png": "imagenes/iconos/ferreteria.webp",
  "imagenes/iconos/flecha.png": "imagenes/iconos/flecha.webp",
  "imagenes/iconos/garantia.png": "imagenes/iconos/garantia.webp",
  "imagenes/iconos/guardar-pdf.png": "imagenes/iconos/guardar-pdf.webp",
  "imagenes/iconos/imprimir.png": "imagenes/iconos/imprimir.webp",
  "imagenes/iconos/inventario.png": "imagenes/iconos/inventario.webp",
  "imagenes/iconos/lavadora.png": "imagenes/iconos/lavadora.webp",
  "imagenes/iconos/linea-blanca.png": "imagenes/iconos/linea-blanca.webp",
  "imagenes/iconos/nisato.png": "imagenes/iconos/nisato.webp",
  "imagenes/iconos/refrigeradora.png": "imagenes/iconos/refrigeradora.webp",
  "imagenes/iconos/resenas.png": "imagenes/iconos/resenas.webp",
  "imagenes/iconos/secadora.png": "imagenes/iconos/secadora.webp",
  "imagenes/iconos/sonido-activado.png": "imagenes/iconos/sonido-activado.webp",
  "imagenes/iconos/sonido-desactivado.png": "imagenes/iconos/sonido-desactivado.webp",
  "imagenes/iconos/soporte.png": "imagenes/iconos/soporte.webp",
  "imagenes/iconos/truper.png": "imagenes/iconos/truper.webp",
  "imagenes/iconos/ubicacion.png": "imagenes/iconos/ubicacion.webp",
  "imagenes/iconos/usuario.png": "imagenes/iconos/usuario.webp",
  "imagenes/iconos/volver-inicio.png": "imagenes/iconos/volver-inicio.webp",
  "imagenes/iconos/whatsapp.png": "imagenes/iconos/whatsapp.webp",
  "imagenes/pagos/contra-entrega.png": "imagenes/pagos/contra-entrega.webp",
  "imagenes/pagos/transferencia.png": "imagenes/pagos/transferencia.webp",
  "imagenes/pagos/yappy.png": "imagenes/pagos/yappy.webp",
  "imagenes/prod_AB0076.jpg": "imagenes/prod_AB0076.webp",
  "imagenes/prod_AB0076.png": "imagenes/prod_AB0076-png.webp",
  "imagenes/prod_AF0001.png": "imagenes/prod_AF0001-png.webp",
  "imagenes/prod_AF0003.jpg": "imagenes/prod_AF0003.webp",
  "imagenes/prod_AF0035.jpg": "imagenes/prod_AF0035.webp",
  "imagenes/prod_AF0109.jpg": "imagenes/prod_AF0109.webp",
  "imagenes/prod_AF0112.jpg": "imagenes/prod_AF0112.webp",
  "imagenes/prod_AF0146.jpg": "imagenes/prod_AF0146.webp",
  "imagenes/prod_AF0177.jpg": "imagenes/prod_AF0177.webp",
  "imagenes/prod_AF0179.jpg": "imagenes/prod_AF0179.webp",
  "imagenes/prod_AF0180.jpg": "imagenes/prod_AF0180.webp",
  "imagenes/prod_AF0181.jpg": "imagenes/prod_AF0181.webp",
  "imagenes/prod_AF0182.jpg": "imagenes/prod_AF0182.webp",
  "imagenes/prod_AF0189.jpg": "imagenes/prod_AF0189.webp",
  "imagenes/prod_AZA00003.jpg": "imagenes/prod_AZA00003.webp",
  "imagenes/prod_AZA00004.jpg": "imagenes/prod_AZA00004.webp",
  "imagenes/prod_AZA00010.jpg": "imagenes/prod_AZA00010.webp",
  "imagenes/prod_AZA00012.jpg": "imagenes/prod_AZA00012.webp",
  "imagenes/prod_AZA00016.jpg": "imagenes/prod_AZA00016-jpg.webp",
  "imagenes/prod_AZO00001.jpg": "imagenes/prod_AZO00001.webp",
  "imagenes/prod_CB00060.jpg": "imagenes/prod_CB00060.webp",
  "imagenes/prod_EH00008.jpg": "imagenes/prod_EH00008.webp",
  "imagenes/prod_FERT0006.jpg": "imagenes/prod_FERT0006.webp",
  "imagenes/prod_FERT0007.jpg": "imagenes/prod_FERT0007.webp",
  "imagenes/prod_FERT0020.jpg": "imagenes/prod_FERT0020-jpg.webp",
  "imagenes/prod_HRT0115.jpg": "imagenes/prod_HRT0115.webp",
  "imagenes/prod_HRT0134.jpg": "imagenes/prod_HRT0134.webp",
  "imagenes/prod_MAYFA0000.jpg": "imagenes/prod_MAYFA0000.webp",
  "imagenes/prod_MAYFA0014.jpg": "imagenes/prod_MAYFA0014.webp",
  "imagenes/prod_MAYFA0015.jpg": "imagenes/prod_MAYFA0015.webp",
  "imagenes/prod_MAYFA0016.jpg": "imagenes/prod_MAYFA0016.webp",
  "imagenes/prod_MAYFA0017.jpg": "imagenes/prod_MAYFA0017.webp",
  "imagenes/prod_MBL0001.jpg": "imagenes/prod_MBL0001.webp",
  "imagenes/prod_MBL0002.png": "imagenes/prod_MBL0002.webp",
  "imagenes/prod_MBL0220.jpg": "imagenes/prod_MBL0220.webp",
  "imagenes/prod_MBL0221.jpg": "imagenes/prod_MBL0221.webp",
  "imagenes/prod_MBL0223.jpg": "imagenes/prod_MBL0223.webp",
  "imagenes/prod_MBL0225.jpg": "imagenes/prod_MBL0225.webp",
  "imagenes/prod_MBL0226.jpg": "imagenes/prod_MBL0226.webp",
  "imagenes/prod_MBL0227.jpg": "imagenes/prod_MBL0227.webp",
  "imagenes/prod_MBL0228.jpg": "imagenes/prod_MBL0228.webp",
  "imagenes/prod_MBL0229.jpg": "imagenes/prod_MBL0229.webp",
  "imagenes/prod_MBL0232.jpg": "imagenes/prod_MBL0232.webp",
  "imagenes/prod_MLW0003.jpg": "imagenes/prod_MLW0003.webp",
  "imagenes/prod_MST0061.jpg": "imagenes/prod_MST0061.webp",
  "imagenes/prod_MST0069.jpg": "imagenes/prod_MST0069.webp",
  "imagenes/prod_MST0070.jpg": "imagenes/prod_MST0070.webp",
  "imagenes/prod_MST0087.jpg": "imagenes/prod_MST0087.webp",
  "imagenes/prod_MST0116.jpg": "imagenes/prod_MST0116.webp",
  "imagenes/prod_MST0122.jpg": "imagenes/prod_MST0122.webp",
  "imagenes/prod_MST0123.jpg": "imagenes/prod_MST0123.webp",
  "imagenes/prod_MST0124.jpg": "imagenes/prod_MST0124.webp",
  "imagenes/prod_MST0134.jpg": "imagenes/prod_MST0134.webp",
  "imagenes/prod_MST0163.jpg": "imagenes/prod_MST0163.webp",
  "imagenes/prod_MST0204.jpg": "imagenes/prod_MST0204.webp",
  "imagenes/prod_MST0207.jpg": "imagenes/prod_MST0207.webp",
  "imagenes/prod_MST0208.jpg": "imagenes/prod_MST0208.webp",
  "imagenes/prod_MST0255.jpg": "imagenes/prod_MST0255.webp",
  "imagenes/prod_MST0256.jpg": "imagenes/prod_MST0256.webp",
  "imagenes/prod_MSW0015.jpg": "imagenes/prod_MSW0015.webp",
  "imagenes/prod_MSW0018.jpg": "imagenes/prod_MSW0018.webp",
  "imagenes/prod_MSW0020.jpg": "imagenes/prod_MSW0020.webp",
  "imagenes/prod_NST0003.jpg": "imagenes/prod_NST0003.webp",
  "imagenes/prod_NST0004.jpg": "imagenes/prod_NST0004.webp",
  "imagenes/prod_NST0008.png": "imagenes/prod_NST0008-png.webp",
  "imagenes/prod_RFZ0002.png": "imagenes/prod_RFZ0002-png.webp",
  "imagenes/prod_SEL0001.jpg": "imagenes/prod_SEL0001.webp",
  "imagenes/prod_SEL0002.jpg": "imagenes/prod_SEL0002.webp",
  "imagenes/prod_SST0002.jpg": "imagenes/prod_SST0002.webp",
  "imagenes/prod_TPR0000.jpg": "imagenes/prod_TPR0000.webp",
  "imagenes/prod_TPR0076.jpg": "imagenes/prod_TPR0076.webp",
  "imagenes/producto1.png": "imagenes/producto1.webp",
  "imagenes/producto10.png": "imagenes/producto10.webp",
  "imagenes/producto11.png": "imagenes/producto11.webp",
  "imagenes/producto12.png": "imagenes/producto12.webp",
  "imagenes/producto13.png": "imagenes/producto13.webp",
  "imagenes/producto14.png": "imagenes/producto14.webp",
  "imagenes/producto15.png": "imagenes/producto15.webp",
  "imagenes/producto16.png": "imagenes/producto16.webp",
  "imagenes/producto17.png": "imagenes/producto17.webp",
  "imagenes/producto18.png": "imagenes/producto18.webp",
  "imagenes/producto19.png": "imagenes/producto19.webp",
  "imagenes/producto2.png": "imagenes/producto2.webp",
  "imagenes/producto20.png": "imagenes/producto20.webp",
  "imagenes/producto21.png": "imagenes/producto21.webp",
  "imagenes/producto22.png": "imagenes/producto22.webp",
  "imagenes/producto23.png": "imagenes/producto23.webp",
  "imagenes/producto3.png": "imagenes/producto3.webp",
  "imagenes/producto4.png": "imagenes/producto4.webp",
  "imagenes/producto5.png": "imagenes/producto5.webp",
  "imagenes/producto6.png": "imagenes/producto6.webp",
  "imagenes/producto7.png": "imagenes/producto7.webp",
  "imagenes/producto8.png": "imagenes/producto8.webp",
  "imagenes/producto9.png": "imagenes/producto9.webp",
  "imagenes/prod_MST0146.png": "imagenes/prod_MST0146.jpg",
  "imagenes/prod_MST0146.jpeg": "imagenes/prod_MST0146.jpg",
  "imagenes/prod_MST0146.webp": "imagenes/prod_MST0146.jpg",
  "imagenes/prod_AF0109.png": "imagenes/prod_AF0109.webp",
  "imagenes/prod_AF0109.jpeg": "imagenes/prod_AF0109.webp",
  "imagenes/prod_AF0243.jpg": "imagenes/prod_AF0243.webp",
  "imagenes/prod_AF0243.png": "imagenes/prod_AF0243.webp",
  "imagenes/prod_AF0243.jpeg": "imagenes/prod_AF0243.webp",
  "imagenes/prod_AF0264.jpg": "imagenes/prod_AF0264.webp",
  "imagenes/prod_AF0264.png": "imagenes/prod_AF0264.webp",
  "imagenes/prod_AF0264.jpeg": "imagenes/prod_AF0264.webp",
  "imagenes/prod_AZO00001.png": "imagenes/prod_AZO00001.webp",
  "imagenes/prod_AZO00001.jpeg": "imagenes/prod_AZO00001.webp",
  "imagenes/prod_RFZ0002.jpeg": "imagenes/prod_RFZ0002-png.webp",
  "imagenes/prod_RFZ0002.webp": "imagenes/prod_RFZ0002-png.webp",
  "imagenes/prod_AF0001.jpg": "imagenes/prod_AF0001-png.webp",
  "imagenes/prod_AF0001.jpeg": "imagenes/prod_AF0001-png.webp",
  "imagenes/prod_AF0187.jpg": "imagenes/prod_AF0187.webp",
  "imagenes/prod_AF0187.png": "imagenes/prod_AF0187.webp",
  "imagenes/prod_AF0187.jpeg": "imagenes/prod_AF0187.webp",
  "imagenes/prod_NST0010.png": "imagenes/prod_NST0010.jpg",
  "imagenes/prod_NST0010.jpeg": "imagenes/prod_NST0010.jpg",
  "imagenes/prod_NST0010.webp": "imagenes/prod_NST0010.jpg",
  "imagenes/prod_AZA00016.png": "imagenes/prod_AZA00016-jpg.webp",
  "imagenes/prod_AZA00016.jpeg": "imagenes/prod_AZA00016-jpg.webp",
  "imagenes/prod_NST0008.jpg": "imagenes/prod_NST0008-png.webp",
  "imagenes/prod_NST0008.jpeg": "imagenes/prod_NST0008-png.webp",
  "imagenes/prod_MG00015.png": "imagenes/prod_MG00015.jpg",
  "imagenes/prod_MG00015.jpeg": "imagenes/prod_MG00015.jpg",
  "imagenes/prod_MG00015.webp": "imagenes/prod_MG00015.jpg",
  "imagenes/prod_AF0128.jpg": "imagenes/prod_AF0128.webp",
  "imagenes/prod_AF0128.png": "imagenes/prod_AF0128.webp",
  "imagenes/prod_AF0128.jpeg": "imagenes/prod_AF0128.webp",
  "imagenes/prod_SST0001.jpg": "imagenes/prod_SST0001.webp",
  "imagenes/prod_SST0001.png": "imagenes/prod_SST0001.webp",
  "imagenes/prod_SST0001.jpeg": "imagenes/prod_SST0001.webp",
  "imagenes/prod_MLW0003.png": "imagenes/prod_MLW0003.webp",
  "imagenes/prod_MLW0003.jpeg": "imagenes/prod_MLW0003.webp",
  "imagenes/prod_MLW0002.jpg": "imagenes/prod_MLW0002.webp",
  "imagenes/prod_MLW0002.png": "imagenes/prod_MLW0002.webp",
  "imagenes/prod_MLW0002.jpeg": "imagenes/prod_MLW0002.webp",
  "imagenes/prod_MBL0002.jpg": "imagenes/prod_MBL0002.webp",
  "imagenes/prod_MBL0002.jpeg": "imagenes/prod_MBL0002.webp",
  "imagenes/prod_MST0120.jpg": "imagenes/prod_MST0120.webp",
  "imagenes/prod_MST0120.png": "imagenes/prod_MST0120.webp",
  "imagenes/prod_MST0120.jpeg": "imagenes/prod_MST0120.webp",
  "imagenes/prod_MSW0015.png": "imagenes/prod_MSW0015.webp",
  "imagenes/prod_MSW0015.jpeg": "imagenes/prod_MSW0015.webp",
  "imagenes/prod_MSW0018.png": "imagenes/prod_MSW0018.webp",
  "imagenes/prod_MSW0018.jpeg": "imagenes/prod_MSW0018.webp",
  "imagenes/prod_AZA00011.png": "imagenes/prod_AZA00011.jpg",
  "imagenes/prod_AZA00011.jpeg": "imagenes/prod_AZA00011.jpg",
  "imagenes/prod_AZA00011.webp": "imagenes/prod_AZA00011.jpg",
  "imagenes/prod_AZA00012.png": "imagenes/prod_AZA00012.webp",
  "imagenes/prod_AZA00012.jpeg": "imagenes/prod_AZA00012.webp",
  "imagenes/prod_AZA00010.png": "imagenes/prod_AZA00010.webp",
  "imagenes/prod_AZA00010.jpeg": "imagenes/prod_AZA00010.webp",
  "imagenes/prod_MSW0020.png": "imagenes/prod_MSW0020.webp",
  "imagenes/prod_MSW0020.jpeg": "imagenes/prod_MSW0020.webp",
  "imagenes/prod_CB00060.png": "imagenes/prod_CB00060.webp",
  "imagenes/prod_CB00060.jpeg": "imagenes/prod_CB00060.webp",
  "imagenes/prod_HRT0115.png": "imagenes/prod_HRT0115.webp",
  "imagenes/prod_HRT0115.jpeg": "imagenes/prod_HRT0115.webp",
  "imagenes/prod_AB0076.jpeg": "imagenes/prod_AB0076-png.webp",
  "imagenes/prod_HRT0134.png": "imagenes/prod_HRT0134.webp",
  "imagenes/prod_HRT0134.jpeg": "imagenes/prod_HRT0134.webp",
  "imagenes/prod_FERT0020.png": "imagenes/prod_FERT0020-jpg.webp",
  "imagenes/prod_FERT0020.jpeg": "imagenes/prod_FERT0020-jpg.webp",
  "imagenes/prod_TPR0076.png": "imagenes/prod_TPR0076.webp",
  "imagenes/prod_TPR0076.jpeg": "imagenes/prod_TPR0076.webp",
  "imagenes/prod_MBL0220.png": "imagenes/prod_MBL0220.webp",
  "imagenes/prod_MBL0220.jpeg": "imagenes/prod_MBL0220.webp",
  "imagenes/prod_MBL0229.png": "imagenes/prod_MBL0229.webp",
  "imagenes/prod_MBL0229.jpeg": "imagenes/prod_MBL0229.webp",
  "imagenes/prod_EH00008.png": "imagenes/prod_EH00008.webp",
  "imagenes/prod_EH00008.jpeg": "imagenes/prod_EH00008.webp",
  "imagenes/prod_AF0035.png": "imagenes/prod_AF0035.webp",
  "imagenes/prod_AF0035.jpeg": "imagenes/prod_AF0035.webp",
  "imagenes/prod_AF0189.png": "imagenes/prod_AF0189.webp",
  "imagenes/prod_AF0189.jpeg": "imagenes/prod_AF0189.webp",
  "imagenes/prod_MBL0232.png": "imagenes/prod_MBL0232.webp",
  "imagenes/prod_MBL0232.jpeg": "imagenes/prod_MBL0232.webp",
  "imagenes/prod_MST0069.png": "imagenes/prod_MST0069.webp",
  "imagenes/prod_MST0069.jpeg": "imagenes/prod_MST0069.webp",
  "imagenes/prod_MST0092.png": "imagenes/prod_MST0092.jpg",
  "imagenes/prod_MST0092.jpeg": "imagenes/prod_MST0092.jpg",
  "imagenes/prod_MST0092.webp": "imagenes/prod_MST0092.jpg",
  "imagenes/prod_MST0116.png": "imagenes/prod_MST0116.webp",
  "imagenes/prod_MST0116.jpeg": "imagenes/prod_MST0116.webp",
  "imagenes/prod_MST0122.png": "imagenes/prod_MST0122.webp",
  "imagenes/prod_MST0122.jpeg": "imagenes/prod_MST0122.webp",
  "imagenes/prod_MST0123.png": "imagenes/prod_MST0123.webp",
  "imagenes/prod_MST0123.jpeg": "imagenes/prod_MST0123.webp",
  "imagenes/prod_MST0124.png": "imagenes/prod_MST0124.webp",
  "imagenes/prod_MST0124.jpeg": "imagenes/prod_MST0124.webp",
  "imagenes/prod_MST0134.png": "imagenes/prod_MST0134.webp",
  "imagenes/prod_MST0134.jpeg": "imagenes/prod_MST0134.webp",
  "imagenes/prod_MST0155.png": "imagenes/prod_MST0155.jpg",
  "imagenes/prod_MST0155.jpeg": "imagenes/prod_MST0155.jpg",
  "imagenes/prod_MST0155.webp": "imagenes/prod_MST0155.jpg",
  "imagenes/prod_MST0204.png": "imagenes/prod_MST0204.webp",
  "imagenes/prod_MST0204.jpeg": "imagenes/prod_MST0204.webp",
  "imagenes/prod_AF0002.png": "imagenes/prod_AF0002.jpg",
  "imagenes/prod_AF0002.jpeg": "imagenes/prod_AF0002.jpg",
  "imagenes/prod_AF0002.webp": "imagenes/prod_AF0002.jpg",
  "imagenes/prod_AF0003.png": "imagenes/prod_AF0003.webp",
  "imagenes/prod_AF0003.jpeg": "imagenes/prod_AF0003.webp",
  "imagenes/prod_AF0177.png": "imagenes/prod_AF0177.webp",
  "imagenes/prod_AF0177.jpeg": "imagenes/prod_AF0177.webp",
  "imagenes/prod_AF0179.png": "imagenes/prod_AF0179.webp",
  "imagenes/prod_AF0179.jpeg": "imagenes/prod_AF0179.webp",
  "imagenes/prod_AF0180.png": "imagenes/prod_AF0180.webp",
  "imagenes/prod_AF0180.jpeg": "imagenes/prod_AF0180.webp",
  "imagenes/prod_AF0181.png": "imagenes/prod_AF0181.webp",
  "imagenes/prod_AF0181.jpeg": "imagenes/prod_AF0181.webp",
  "imagenes/prod_AF0182.png": "imagenes/prod_AF0182.webp",
  "imagenes/prod_AF0182.jpeg": "imagenes/prod_AF0182.webp",
  "imagenes/prod_NST0003.png": "imagenes/prod_NST0003.webp",
  "imagenes/prod_NST0003.jpeg": "imagenes/prod_NST0003.webp",
  "imagenes/prod_NST0004.png": "imagenes/prod_NST0004.webp",
  "imagenes/prod_NST0004.jpeg": "imagenes/prod_NST0004.webp",
  "imagenes/prod_AZA00003.png": "imagenes/prod_AZA00003.webp",
  "imagenes/prod_AZA00003.jpeg": "imagenes/prod_AZA00003.webp",
  "imagenes/prod_AZA00004.png": "imagenes/prod_AZA00004.webp",
  "imagenes/prod_AZA00004.jpeg": "imagenes/prod_AZA00004.webp",
  "imagenes/prod_AF0122.png": "imagenes/prod_AF0122.jpg",
  "imagenes/prod_AF0122.jpeg": "imagenes/prod_AF0122.jpg",
  "imagenes/prod_AF0122.webp": "imagenes/prod_AF0122.jpg",
  "imagenes/prod_MBL0001.png": "imagenes/prod_MBL0001.webp",
  "imagenes/prod_MBL0001.jpeg": "imagenes/prod_MBL0001.webp",
  "imagenes/prod_MST0061.png": "imagenes/prod_MST0061.webp",
  "imagenes/prod_MST0061.jpeg": "imagenes/prod_MST0061.webp",
  "imagenes/prod_MST0070.png": "imagenes/prod_MST0070.webp",
  "imagenes/prod_MST0070.jpeg": "imagenes/prod_MST0070.webp",
  "imagenes/prod_MST0071.png": "imagenes/prod_MST0071.jpg",
  "imagenes/prod_MST0071.jpeg": "imagenes/prod_MST0071.jpg",
  "imagenes/prod_MST0071.webp": "imagenes/prod_MST0071.jpg",
  "imagenes/prod_MST0087.png": "imagenes/prod_MST0087.webp",
  "imagenes/prod_MST0087.jpeg": "imagenes/prod_MST0087.webp",
  "imagenes/prod_SST0002.png": "imagenes/prod_SST0002.webp",
  "imagenes/prod_SST0002.jpeg": "imagenes/prod_SST0002.webp",
  "imagenes/prod_AF0112.png": "imagenes/prod_AF0112.webp",
  "imagenes/prod_AF0112.jpeg": "imagenes/prod_AF0112.webp",
  "imagenes/prod_AF0145.png": "imagenes/prod_AF0145.jpg",
  "imagenes/prod_AF0145.jpeg": "imagenes/prod_AF0145.jpg",
  "imagenes/prod_AF0145.webp": "imagenes/prod_AF0145.jpg",
  "imagenes/prod_AF0146.png": "imagenes/prod_AF0146.webp",
  "imagenes/prod_AF0146.jpeg": "imagenes/prod_AF0146.webp",
  "imagenes/prod_AF0147.png": "imagenes/prod_AF0147.jpg",
  "imagenes/prod_AF0147.jpeg": "imagenes/prod_AF0147.jpg",
  "imagenes/prod_AF0147.webp": "imagenes/prod_AF0147.jpg",
  "imagenes/prod_MST0163.png": "imagenes/prod_MST0163.webp",
  "imagenes/prod_MST0163.jpeg": "imagenes/prod_MST0163.webp",
  "imagenes/prod_MST0207.png": "imagenes/prod_MST0207.webp",
  "imagenes/prod_MST0207.jpeg": "imagenes/prod_MST0207.webp",
  "imagenes/prod_MST0208.png": "imagenes/prod_MST0208.webp",
  "imagenes/prod_MST0208.jpeg": "imagenes/prod_MST0208.webp",
  "imagenes/prod_MST0255.png": "imagenes/prod_MST0255.webp",
  "imagenes/prod_MST0255.jpeg": "imagenes/prod_MST0255.webp",
  "imagenes/prod_MST0256.png": "imagenes/prod_MST0256.webp",
  "imagenes/prod_MST0256.jpeg": "imagenes/prod_MST0256.webp",
  "imagenes/prod_TPR0000.png": "imagenes/prod_TPR0000.webp",
  "imagenes/prod_TPR0000.jpeg": "imagenes/prod_TPR0000.webp",
  "imagenes/prod_AB0001.png": "imagenes/prod_AB0001.jpg",
  "imagenes/prod_AB0001.jpeg": "imagenes/prod_AB0001.jpg",
  "imagenes/prod_AB0001.webp": "imagenes/prod_AB0001.jpg",
  "imagenes/prod_FERT0006.png": "imagenes/prod_FERT0006.webp",
  "imagenes/prod_FERT0006.jpeg": "imagenes/prod_FERT0006.webp",
  "imagenes/prod_FERT0007.png": "imagenes/prod_FERT0007.webp",
  "imagenes/prod_FERT0007.jpeg": "imagenes/prod_FERT0007.webp",
  "imagenes/prod_MAYFA0000.png": "imagenes/prod_MAYFA0000.webp",
  "imagenes/prod_MAYFA0000.jpeg": "imagenes/prod_MAYFA0000.webp",
  "imagenes/prod_MAYFA0014.png": "imagenes/prod_MAYFA0014.webp",
  "imagenes/prod_MAYFA0014.jpeg": "imagenes/prod_MAYFA0014.webp",
  "imagenes/prod_MAYFA0015.png": "imagenes/prod_MAYFA0015.webp",
  "imagenes/prod_MAYFA0015.jpeg": "imagenes/prod_MAYFA0015.webp",
  "imagenes/prod_MAYFA0016.png": "imagenes/prod_MAYFA0016.webp",
  "imagenes/prod_MAYFA0016.jpeg": "imagenes/prod_MAYFA0016.webp",
  "imagenes/prod_MAYFA0017.png": "imagenes/prod_MAYFA0017.webp",
  "imagenes/prod_MAYFA0017.jpeg": "imagenes/prod_MAYFA0017.webp",
  "imagenes/prod_MBL0221.png": "imagenes/prod_MBL0221.webp",
  "imagenes/prod_MBL0221.jpeg": "imagenes/prod_MBL0221.webp",
  "imagenes/prod_MBL0222.png": "imagenes/prod_MBL0222.jpg",
  "imagenes/prod_MBL0222.jpeg": "imagenes/prod_MBL0222.jpg",
  "imagenes/prod_MBL0222.webp": "imagenes/prod_MBL0222.jpg",
  "imagenes/prod_MBL0223.png": "imagenes/prod_MBL0223.webp",
  "imagenes/prod_MBL0223.jpeg": "imagenes/prod_MBL0223.webp",
  "imagenes/prod_MBL0225.png": "imagenes/prod_MBL0225.webp",
  "imagenes/prod_MBL0225.jpeg": "imagenes/prod_MBL0225.webp",
  "imagenes/prod_MBL0226.png": "imagenes/prod_MBL0226.webp",
  "imagenes/prod_MBL0226.jpeg": "imagenes/prod_MBL0226.webp",
  "imagenes/prod_MBL0227.png": "imagenes/prod_MBL0227.webp",
  "imagenes/prod_MBL0227.jpeg": "imagenes/prod_MBL0227.webp",
  "imagenes/prod_MBL0228.png": "imagenes/prod_MBL0228.webp",
  "imagenes/prod_MBL0228.jpeg": "imagenes/prod_MBL0228.webp",
  "imagenes/prod_SEL0001.png": "imagenes/prod_SEL0001.webp",
  "imagenes/prod_SEL0001.jpeg": "imagenes/prod_SEL0001.webp",
  "imagenes/prod_SEL0002.png": "imagenes/prod_SEL0002.webp",
  "imagenes/prod_SEL0002.jpeg": "imagenes/prod_SEL0002.webp"
};
function rutaImagenOptimizada(ruta) { return Object.hasOwn(RUTAS_IMAGENES_LEGADAS, ruta) ? RUTAS_IMAGENES_LEGADAS[ruta] : ruta; }
CATALOGO_INICIAL.forEach(p => {
  if (RUTAS_IMAGENES_CORRECTAS[p.id]) p.imagen = RUTAS_IMAGENES_CORRECTAS[p.id];
  p.imagenRespaldo = "";
});

const CLAVE_INVENTARIO = "inventarioMarin", CLAVE_CARRITO = "carritoMarin", CLAVE_FAVORITOS = "favoritosMarin", CLAVE_DESEOS = "deseosMarin", CLAVE_RATINGS = "calificacionesMarin", CLAVE_COMENTARIOS = "comentariosMarin";

let filtroActual = "todos", subcategoriaActual = "", busquedaActual = "", timeoutToast, favoritoAnimado = "";

const q = s => document.querySelector(s), dinero = n => "B/. " + Number(n).toFixed(2);

function leer(clave, base) {
  try {
    const v = JSON.parse(localStorage.getItem(clave));
    return v ?? base
  } catch { return base }
}
function guardar(clave, v) { localStorage.setItem(clave, JSON.stringify(v)); document.dispatchEvent(new CustomEvent("marin:datos-guardados", { detail: { clave } })) }
function inventario() {
  let v = leer(CLAVE_INVENTARIO, null);
  let esNuevo = false;
  if (!Array.isArray(v)) {
    v = CATALOGO_INICIAL.map(p => ({ ...p }));
    esNuevo = true;
    guardar(CLAVE_INVENTARIO, v)
  }
  if (!esNuevo && localStorage.getItem("catalogoMarinVersion") !== VERSION_CATALOGO_INVENTARIO) {
    const idsExistentes = new Set(v.map(p => p.id));
    const incorporaciones = CATALOGO_INICIAL.filter(p => IDS_AMPLIACION_CATALOGO.has(p.id) && !idsExistentes.has(p.id));
    if (incorporaciones.length) {
      v.push(...incorporaciones.map(p => ({ ...p })));
      guardar(CLAVE_INVENTARIO, v);
    }
  }
  const migrarImagenes = localStorage.getItem("inventarioMarinImgVersion") !== VERSION_IMAGENES_INVENTARIO;
  let cambio = false;
  v.forEach(p => {
    const base = CATALOGO_INICIAL.find(x => x.id === p.id);
    if (!p.imagenEliminada && !esImagenDataUrl(p.imagen)) {
      const ruta = rutaImagenOptimizada(p.imagen) || (base && base.imagen);
      if (ruta && ruta !== p.imagen) { p.imagen = ruta; cambio = true; }
    }
    if (base && p.imagenRespaldo) {
      p.imagenRespaldo = "";
      cambio = true
    }
  });
  if (cambio) guardar(CLAVE_INVENTARIO, v);
  if (migrarImagenes) localStorage.setItem("inventarioMarinImgVersion", VERSION_IMAGENES_INVENTARIO);
  if (esNuevo || localStorage.getItem("catalogoMarinVersion") !== VERSION_CATALOGO_INVENTARIO) localStorage.setItem("catalogoMarinVersion", VERSION_CATALOGO_INVENTARIO);
  return v
}
function producto(id) { return inventario().find(p => p.id === String(id)) }
function limpiarNombreArchivo(valor) { return String(valor || "").trim().replace(/[^a-zA-Z0-9_-]+/g, "_") }
function iconoCategoria(categoria) { return ({ "repuestos-refrigeradora": "❄️", "repuestos-estufa": "🔥", "repuestos-lavadora": "🧺", "repuestos-secadora": "♨️", ferreteria: "🛠️", equipos: "🏠" })[categoria] || "📦" }
function manejarImagenAutomatica(imgEl, producto) {
  const esDataUrl = /^data:image\/(?:jpeg|png|webp);base64,/i.test(String(producto.imagen || ""));
  const rutas = producto.imagenEliminada ? [] : (esDataUrl ? [producto.imagen] : [producto.imagen, "imagenes/prod_" + producto.id + ".jpg", "imagenes/prod_" + producto.id + ".png", "imagenes/prod_" + producto.id + ".jpeg", "imagenes/prod_" + producto.id + ".webp", "imagenes/" + producto.id + ".png", "imagenes/" + producto.id + ".jpg", "imagenes/" + limpiarNombreArchivo(producto.codParte) + ".png", "imagenes/" + limpiarNombreArchivo(producto.codParte) + ".jpg", producto.imagenRespaldo]).map(rutaImagenOptimizada).filter((ruta, indice, lista) => ruta && lista.indexOf(ruta) === indice);
  const intento = Number(imgEl.dataset.intento || 0);
  if (intento < rutas.length) {
    imgEl.dataset.intento = String(intento + 1);
    imgEl.src = rutas[intento];
    return
  }
  imgEl.onerror = null;
  imgEl.hidden = true;
  const contenedor = imgEl.closest(".imagen-producto");
  if (contenedor) {
    contenedor.classList.add("sin-imagen");
    const aviso = contenedor.querySelector(".imagen-vacia");
    if (aviso) aviso.textContent = iconoCategoria(producto.categoria) + " " + producto.codParte + " · falta: imagenes/prod_" + producto.id + ".jpg"
  }
}
function sincronizarRutasDeImagen() {
  inventario().forEach(p => {
    if (p.imagenEliminada || (RUTAS_IMAGENES_CORRECTAS[p.id] && p.imagen === RUTAS_IMAGENES_CORRECTAS[p.id])) return; const esDataUrl = /^data:image\/(?:jpeg|png|webp);base64,/i.test(String(p.imagen || "")); const candidatas = esDataUrl ? [p.imagen] : [p.imagen, "imagenes/prod_" + p.id + ".jpg", "imagenes/prod_" + p.id + ".png", "imagenes/prod_" + p.id + ".jpeg", "imagenes/prod_" + p.id + ".webp", "imagenes/" + p.id + ".png", "imagenes/" + p.id + ".jpg", "imagenes/" + limpiarNombreArchivo(p.codParte) + ".png", "imagenes/" + limpiarNombreArchivo(p.codParte) + ".jpg"].map(rutaImagenOptimizada).filter((ruta, i, a) => ruta && a.indexOf(ruta) === i);
    const probar = indice => {
      if (indice >= candidatas.length) return;
      const prueba = new Image();
      prueba.onload = () => {
        if (p.imagen !== candidatas[indice]) {
          const datos = inventario(), actual = datos.find(x => x.id === p.id);
          if (actual) {
            actual.imagen = candidatas[indice];
            guardar(CLAVE_INVENTARIO, datos)
          }
        }
      };
      prueba.onerror = () => probar(indice + 1);
      prueba.src = candidatas[indice]
    };
    probar(0)
  })
}
function carrito() {
  const v = leer(CLAVE_CARRITO, []);
  return (Array.isArray(v) ? v : []).map(i => {
    const p = producto(i.id), c = Number(i.cantidad);
    return p && c > 0 ? { ...p, cantidad: c } : null
  }).filter(Boolean)
}
function guardarCarrito(items) { guardar(CLAVE_CARRITO, items.map(i => ({ id: String(i.id), cantidad: Number(i.cantidad) }))) }
function sincronizarCarrito(animarContador = false) {
  mostrarCarrito();
  contador(animarContador)
}
function contador(animar) {
  const e = q("#contadorCarrito");
  if (e) {
    e.textContent = carrito().reduce((s, p) => s + p.cantidad, 0);
  }
  if (e && animar) {
    e.classList.remove("contador-animado");
    void e.offsetWidth;
    e.classList.add("contador-animado")
  }
  renderizarDrawerCarrito();
  actualizarIconosCabeceraCarrito();
}
function actualizarIconosCabeceraCarrito() {
  const archivo = carrito().length ? "carrito-lleno.png" : "carrito-vacio.png";
  document.querySelectorAll(".cart-pill").forEach(enlace => {
    const imagen = enlace.querySelector(".icono-carrito-estado"), respaldo = enlace.querySelector(".icono-carrito-respaldo");
    if (!imagen) return;
    imagen.hidden = false;
    if (respaldo) respaldo.hidden = true;
    imagen.onerror = () => { imagen.hidden = true; if (respaldo) respaldo.hidden = false };
    imagen.src = rutaImagenOptimizada("imagenes/iconos/" + archivo);
    imagen.alt = "";
  });
}
function marcarAgregadoEnBoton(boton) {
  if (!boton?.classList?.contains("agregar")) return;
  clearTimeout(boton.__temporizadorIconoAgregado);
  const actualizar = nombre => {
    const icono = boton.querySelector(".icono-agregar-carrito");
    if (!icono) return;
    if (icono.tagName === "IMG") {
      icono.onerror = () => { };
      icono.src = rutaImagenOptimizada("imagenes/iconos/" + nombre + ".png");
      icono.dataset.iconoLocal = nombre;
    } else {
      icono.dataset.iconoLocal = nombre;
      delete icono.dataset.iconoLocalListo;
      cargarIconosLocales(boton);
    }
  };
  actualizar("carrito-agregado");
  boton.classList.add("agregar-confirmado");
  boton.__temporizadorIconoAgregado = setTimeout(() => {
    actualizar("carrito-agregar");
    boton.classList.remove("agregar-confirmado");
  }, 2000);
}
function toast(m) {
  let e = q("#toastNotificacion");
  if (!e) {
    e = document.createElement("div");
    e.id = "toastNotificacion";
    e.className = "toast-notificacion";
    e.setAttribute("role", "status");
    document.body.append(e)
  } e.textContent = m;
  e.classList.remove("toast-visible");
  void e.offsetWidth;
  e.classList.add("toast-visible");
  clearTimeout(timeoutToast);
  timeoutToast = setTimeout(() => e.classList.remove("toast-visible"), 2800)
}
let audioAccionMarin;
function reproducirSonidoAccion() {
  if (!globalThis.Audio) return;
  try {
    if (!audioAccionMarin) {
      audioAccionMarin = new Audio("./audios/nightfall.wav");
      audioAccionMarin.preload = "auto";
      audioAccionMarin.volume = .4;
      audioAccionMarin.addEventListener("error", () => { }, { passive: true })
    }
    audioAccionMarin.pause();
    audioAccionMarin.currentTime = 0;
    const reproduccion = audioAccionMarin.play();
    if (reproduccion?.catch) reproduccion.catch(() => { })
  } catch { }
}
function deshacerAgregadoCarrito(id, cantidad = 1) {
  const items = carrito(), item = items.find(productoCarrito => productoCarrito.id === id);
  if (!item) return false;
  item.cantidad -= Math.min(cantidad, item.cantidad);
  guardarCarrito(items.filter(productoCarrito => productoCarrito.cantidad > 0));
  contador(true);
  mostrarCarrito();
  return true
}
function mostrarSwipeToast(productoAgregado, cantidad = 1) {
  if (!productoAgregado) return;
  let pila = q("#swipeToastStack");
  if (!pila) {
    pila = document.createElement("section");
    pila.id = "swipeToastStack";
    pila.className = "swipe-toast-stack";
    pila.setAttribute("aria-live", "polite");
    pila.setAttribute("aria-relevant", "additions");
    document.body.append(pila)
  }
  while (pila.children.length >= 3) pila.firstElementChild?.remove();
  const aviso = document.createElement("article"), imagen = document.createElement("img"), cuerpo = document.createElement("div"), titulo = document.createElement("strong"), nombre = document.createElement("span"), detalle = document.createElement("small"), deshacer = document.createElement("button"), progreso = document.createElement("i");
  aviso.className = "swipe-toast";
  aviso.setAttribute("role", "status");
  imagen.className = "swipe-toast-imagen";
  imagen.src = productoAgregado.imagen || "";
  imagen.alt = productoAgregado.nombre;
  imagen.dataset.intento = "1";
  imagen.onerror = () => manejarImagenAutomatica(imagen, productoAgregado);
  cuerpo.className = "swipe-toast-cuerpo";
  titulo.textContent = "¡Producto agregado!";
  nombre.textContent = productoAgregado.nombre;
  detalle.textContent = "Agregado al carrito";
  cuerpo.append(titulo, nombre, detalle);
  deshacer.type = "button";
  deshacer.className = "swipe-toast-deshacer";
  deshacer.textContent = "Deshacer";
  deshacer.setAttribute("aria-label", "Deshacer agregado de " + productoAgregado.nombre);
  progreso.className = "swipe-toast-progreso";
  aviso.append(imagen, cuerpo, deshacer, progreso);
  pila.append(aviso);
  let restante = 4000, inicio = 0, temporizador, cerrado = false, inicioX = 0, desplazamientoX = 0;
  const pausar = () => { if (!temporizador) return; restante -= performance.now() - inicio; clearTimeout(temporizador); temporizador = null; progreso.style.animationPlayState = "paused" };
  const reanudar = () => { if (cerrado || temporizador || restante <= 0) return; inicio = performance.now(); temporizador = setTimeout(() => cerrar(), restante); progreso.style.animationPlayState = "running" };
  const cerrar = direccion => { if (cerrado) return; cerrado = true; clearTimeout(temporizador); aviso.classList.add("swipe-toast-saliendo"); if (direccion === "izquierda") aviso.classList.add("sale-izquierda"); setTimeout(() => aviso.remove(), 400) };
  aviso.__cerrar = cerrar;
  aviso.__invalidar = () => { cerrado = true; clearTimeout(temporizador); deshacer.disabled = true; aviso.remove() };
  deshacer.onclick = () => { if (!deshacerAgregadoCarrito(productoAgregado.id, cantidad)) return cerrar(); deshacer.disabled = true; deshacer.textContent = "Deshecho"; cerrar() };
  aviso.addEventListener("pointerdown", evento => { if (evento.target.closest("button")) return; inicioX = evento.clientX; desplazamientoX = 0; pausar(); aviso.setPointerCapture?.(evento.pointerId); aviso.classList.add("swipe-toast-arrastrando") });
  aviso.addEventListener("pointermove", evento => { if (!aviso.classList.contains("swipe-toast-arrastrando")) return; desplazamientoX = evento.clientX - inicioX; aviso.style.transform = "translateX(" + desplazamientoX + "px)" });
  const terminarArrastre = () => { if (!aviso.classList.contains("swipe-toast-arrastrando")) return; aviso.classList.remove("swipe-toast-arrastrando"); if (Math.abs(desplazamientoX) >= 40) return cerrar(desplazamientoX < 0 ? "izquierda" : "derecha"); aviso.style.removeProperty("transform"); reanudar() };
  aviso.addEventListener("pointerup", terminarArrastre);
  aviso.addEventListener("pointercancel", terminarArrastre);
  aviso.addEventListener("pointerenter", pausar);
  aviso.addEventListener("pointerleave", reanudar);
  aviso.addEventListener("focusin", pausar);
  aviso.addEventListener("focusout", reanudar);
  requestAnimationFrame(() => { aviso.classList.add("swipe-toast-visible"); reanudar() })
}
function agregarCarrito(id, origen) {
  const p = producto(id), c = carrito(), x = c.find(i => i.id === id);
  if (!p || !p.stock) return toast("Producto sin existencias");
  if (x) {
    if (x.cantidad >= p.stock) return toast("Cantidad máxima disponible");
    x.cantidad++
  } else c.push({ ...p, cantidad: 1 });
  guardarCarrito(c);
  contador(true);
  marcarAgregadoEnBoton(origen);
  mostrarSwipeToast(p, 1);
  triggerClickSpark(origen, { color: "#3159B8" });
  reproducirSonidoAccion()
}
function agregarCantidadCarrito(id, cantidad, origen) {
  const p = producto(id), items = carrito(), existente = items.find(item => item.id === id), solicitada = Math.max(1, Math.floor(Number(cantidad) || 1)), yaEnCarrito = existente?.cantidad || 0, disponible = Math.max(0, Number(p?.stock || 0) - yaEnCarrito), unidades = Math.min(solicitada, disponible);
  if (!p || !disponible) return toast(p?.stock ? "Cantidad máxima disponible" : "Producto sin existencias");
  if (existente) existente.cantidad += unidades;
  else items.push({ ...p, cantidad: unidades });
  guardarCarrito(items);
  contador(true);
  marcarAgregadoEnBoton(origen);
  mostrarSwipeToast(p, unidades);
  triggerClickSpark(origen, { color: "#3159B8" });
  reproducirSonidoAccion();
  return unidades;
}
function cambiarCantidad(id, n) {
  const c = carrito(), p = c.find(i => i.id === id);
  if (!p) return;
  p.cantidad = Math.max(0, Math.min(p.stock, p.cantidad + n));
  guardarCarrito(c.filter(i => i.cantidad));
  sincronizarCarrito()
}
function eliminarProducto(id) {
  const idProducto = String(id);
  guardarCarrito(carrito().filter(i => String(i.id) !== idProducto));
  sincronizarCarrito()
}
function vaciarCarrito() {
  guardarCarrito([]);
  localStorage.removeItem(CLAVE_DESCUENTO);
  q("#swipeToastStack")?.querySelectorAll(".swipe-toast").forEach(aviso => aviso.__invalidar?.() || aviso.remove());
  sincronizarCarrito(true)
}
function mostrarCarritoLegacy() {
  const box = q("#carritoContenido");
  if (!box) return;
  const c = carrito();
  box.replaceChildren();
  if (!c.length) { box.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío. <a href="productos.html">Explora el catálogo</a>.</p>' } else c.forEach(p => {
    const a = document.createElement("article");
    a.className = "item-carrito";
    a.innerHTML = '<img class="img-carrito" src="' + p.imagen + '" alt=""><div><h3></h3><p>Precio unitario: ' + dinero(p.precioItbms) + '</p><p>Subtotal: <strong>' + dinero(p.precioItbms * p.cantidad) + '</strong></p></div><div class="cantidad"><button type="button">−</button><span>' + p.cantidad + '</span><button type="button">+</button></div><button type="button" class="eliminar">Eliminar</button>';
    a.querySelector("h3").textContent = p.nombre;
    a.querySelectorAll(".cantidad button")[0].onclick = () => cambiarCantidad(p.id, -1);
    a.querySelectorAll(".cantidad button")[1].onclick = () => cambiarCantidad(p.id, 1);
    a.querySelector(".eliminar").onclick = () => eliminarProducto(p.id);
    box.append(a)
  });
  const t = q("#totalCarrito");
  if (t) t.textContent = c.reduce((s, p) => s + p.precioItbms * p.cantidad, 0).toFixed(2)
}
function listaLegacy(clave) {
  const v = leer(clave, []);
  return Array.isArray(v) ? v : []
}
function alternarLegacy(clave, id) {
  const v = listaLegacy(clave), i = v.indexOf(id);
  if (i < 0) v.push(id);
  else v.splice(i, 1);
  guardar(clave, v);
  renderizarCatalogo();
  return i < 0
}
function promedio(id) {
  const v = leer(CLAVE_RATINGS, {})[id] || [];
  return v.length ? v.reduce((s, n) => s + n, 0) / v.length : 0
}
function calificarLegacy(id, n) {
  const v = leer(CLAVE_RATINGS, {});
  v[id] = [...(v[id] || []), n];
  guardar(CLAVE_RATINGS, v);
  renderizarCatalogo()
}
function tarjeta(p) {
  const fav = lista(CLAVE_FAVORITOS).includes(p.id), des = lista(CLAVE_DESEOS).includes(p.id), avg = promedio(p.id), cantidadRatings = (leer(CLAVE_RATINGS, {})[p.id] || []).length, e = document.createElement("article");
  const codigos = p.codParte === p.codigoBarras ? p.codParte : p.codParte + " · " + p.codigoBarras;
  e.className = "producto producto-dinamico";
  e.innerHTML = '<div class="imagen-producto quick-view-disparador" role="button" tabindex="0" aria-label="Ver información de ' + escapar(p.nombre) + '"><img src="' + p.imagen + '" alt="" loading="lazy" decoding="async"><span class="imagen-vacia">Imagen local pendiente</span></div><p class="codigo-producto">Código: ' + codigos + '</p><h3 class="quick-view-disparador" role="button" tabindex="0" title=""></h3><p class="descripcion-producto" title=""></p><strong class="precio-producto">' + dinero(precioEfectivo(p)) + '</strong><div class="calificaciones-producto"><div class="rating" aria-label="Calificar producto"></div><small class="promedio-rating">' + (avg ? avg.toFixed(1) + ' · ' + cantidadRatings + (cantidadRatings === 1 ? ' valoración' : ' valoraciones') : "Sin calificaciones") + '</small></div><div class="acciones-secundarias"><button class="accion favorito-corazon' + (fav ? ' seleccionado' : '') + (favoritoAnimado === p.id ? ' animar-corazon' : '') + '" type="button" aria-label="' + (fav ? 'Quitar de favoritos' : 'Agregar a favoritos') + '" aria-pressed="' + fav + '" data-tooltip="' + (fav ? 'Quitar de favoritos' : 'Agregar a favoritos') + '"><span class="particulas-corazon" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 21l8.8-8.7a5.4 5.4 0 0 0 0-7.7Z"/></svg></button><button class="accion deseo" type="button" aria-label="' + (des ? 'Quitar de la lista de deseos' : 'Agregar a la lista de deseos') + '">' + iconoAccion("bookmark", "accion-icono") + '<span class="tooltip-accion" aria-hidden="true">' + (des ? "Quitar de la lista de deseos" : "Agregar a la lista de deseos") + '</span></button><button class="accion resena" type="button" aria-label="Ver reseñas del producto">' + iconoAccion("chat", "accion-icono") + '<span class="tooltip-accion" aria-hidden="true">Ver reseñas del producto</span></button></div><div class="producto-acciones-principales"><button class="mas-informacion" type="button">Más información</button><button class="agregar" type="button">' + iconoUI("cart", "accion-icono") + '<span>Agregar al carrito</span></button></div>';
  e.querySelector("h3").textContent = p.nombre;
  e.querySelector("h3").title = p.nombre;
  e.querySelector(".descripcion-producto").textContent = p.descripcion;
  e.querySelector(".descripcion-producto").title = p.descripcion;
  e.querySelector("img").alt = p.nombre;
  const imagenProducto = e.querySelector("img");
  imagenProducto.dataset.intento = "1";
  imagenProducto.onerror = () => manejarImagenAutomatica(imagenProducto, p);
  ["Malo", "Regular", "Bueno", "Muy bueno", "Excelente"].forEach((n, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "estrella" + (i < Math.round(avg) ? " activa" : "");
    b.title = n;
    b.setAttribute("aria-label", n);
    b.textContent = "★";
    b.onclick = () => calificar(p.id, i + 1, b);
    e.querySelector(".rating").append(b)
  });
  e.querySelector(".favorito-corazon").onclick = evento => { if (!sesion()) return pedirAcceso(); favoritoAnimado = p.id; const agregado = alternar(CLAVE_FAVORITOS, p.id); if (agregado) { triggerClickSpark(null, { color: "#FF4D6D", count: 4, size: 8, radius: 18, x: evento.clientX, y: evento.clientY }); reproducirSonidoAccion() } toast(agregado ? "Guardado en favoritos" : "Eliminado de favoritos"); setTimeout(() => { if (favoritoAnimado === p.id) { favoritoAnimado = ""; renderizarCatalogo(); destacados() } }, 560) };
  configurarFuseDeseo(e.querySelector(".deseo"), p.id);
  e.querySelector(".resena").onclick = evento => resenas(p.id, evento.currentTarget);
  const botonAgregar = e.querySelector(".agregar"), iconoAgregar = botonAgregar.querySelector(".icon-ui");
  if (iconoAgregar) { iconoAgregar.classList.add("icono-agregar-carrito"); iconoAgregar.dataset.iconoLocal = "carrito-agregar" }
  botonAgregar.onclick = evento => agregarCarrito(p.id, evento.currentTarget);
  const abrirDetalle = evento => { if (evento.type === "keydown" && !["Enter", " "].includes(evento.key)) return; evento.preventDefault(); abrirQuickView(p.id, evento.currentTarget); };
  e.querySelectorAll(".quick-view-disparador").forEach(disparador => { disparador.addEventListener("click", abrirDetalle); disparador.addEventListener("keydown", abrirDetalle); });
  e.querySelector(".mas-informacion").onclick = evento => abrirQuickView(p.id, evento.currentTarget);
  queueMicrotask(() => cargarIconosLocales(e));
  return e
}
function subcategoriaProducto(p) {
  if (p.subcategoria) return p.subcategoria;
  const t = [p.nombre, p.descripcion, p.codParte].join(" ").toLowerCase();
  const mapa = {
    "repuestos-refrigeradora": [[/motor|fan|ventilador/, "Motores y ventiladores"], [/capacitor/, "Capacitores"], [/relay|protector|ptc|bimetal/, "Relays y protectores"], [/filtro/, "Filtros"]],
    "repuestos-estufa": [[/quemador|tapa|aro|triple llama/, "Quemadores"], [/válvula|valvula|regulador|fitin/, "Válvulas y reguladores"], [/parrilla/, "Parrillas y accesorios"]],
    "repuestos-lavadora": [[/bomba|drain/, "Bombas de desagüe"], [/tarjeta|board|motor|actuador/, "Tarjetas y motores"], [/suspensi|polea|transmisi/, "Suspensiones"], [/sensor|presostato|switch|cerradura/, "Sensores y switches"]],
    "repuestos-secadora": [[/ignitor|resistencia|coil|bobina/, "Ignitores y resistencias"], [/correa|polea|perilla/, "Correas y poleas"], [/sensor|filtro|termofusible|timer/, "Sensores y filtros"]],
    ferreteria: [[/dado|llave|socket/, "Dados y llaves"], [/extensi|breaker|roseta|conector|foco/, "Accesorios eléctricos"], [/.*/, "Herramientas manuales"]],
    equipos: [[/lavadora/, "Lavadoras"], [/estufa|cocina|vaporera|mesa|reverbero/, "Estufas"], [/.*/, "Equipos comerciales"]]
  };
  return (mapa[p.categoria] || []).find(([prueba]) => prueba.test(t))?.[1] || "Otros";
}
function coincidencias() {
  const term = busquedaActual.toLowerCase();
  return inventario().filter(p => (filtroActual === "todos" || p.categoria === filtroActual) && (!subcategoriaActual || subcategoriaProducto(p) === subcategoriaActual) && [p.nombre, p.codParte, p.codigoBarras, p.id].join(" ").toLowerCase().includes(term))
}
function renderizarCatalogo() {
  const box = q("#listaProductos");
  if (!box) return;
  const r = coincidencias();
  box.replaceChildren(...r.map(tarjeta));
  if (!r.length) box.innerHTML = '<p class="catalogo-vacio">No encontramos productos con ese criterio.</p>';
  document.querySelectorAll("[data-categoria]").forEach(b => b.classList.toggle("activo", b.dataset.categoria === filtroActual))
}
function abrirQuickView(id, disparador) {
  const p = producto(id);
  if (!p) return;
  const precio = precioEfectivo(p), oferta = ofertaDe(p.id), descuento = descuentoOferta(p), enCarrito = carrito().find(item => item.id === p.id)?.cantidad || 0, contenido = document.createElement("section");
  let disponibles = Math.max(0, Number(p.stock || 0) - enCarrito);
  contenido.className = "quick-view";
  const etiquetaCategoria = categoriaBusqueda(p.categoria), subcategoria = subcategoriaProducto(p), precioAnterior = descuento && precio < Number(p.precioItbms) ? '<s>' + dinero(p.precioItbms) + '</s><em>-' + Number(oferta.porcentaje || 0) + '%</em>' : "", detalles = [p.caracteristicas, p.compatibilidad].filter(Boolean);
  contenido.innerHTML = '<div class="quick-view-principal"><div class="quick-view-imagen"><img src="' + escapar(p.imagen || "") + '" alt="' + escapar(p.nombre) + '"></div><div class="quick-view-resumen"><p class="quick-view-categoria">' + escapar(etiquetaCategoria) + (subcategoria ? ' · ' + escapar(subcategoria) : "") + '</p><h3>' + escapar(p.nombre) + '</h3><p class="quick-view-codigo">Código / SKU: <strong>' + escapar(p.codParte || p.codigoBarras || p.id) + '</strong></p>' + (p.marca ? '<p class="quick-view-marca">Marca: <strong>' + escapar(p.marca) + '</strong></p>' : "") + '<div class="quick-view-precio"><strong>' + dinero(precio) + '</strong>' + precioAnterior + '</div><p class="quick-view-stock ' + (disponibles ? "disponible" : "agotado") + '">' + (disponibles ? disponibles + " unidad" + (disponibles === 1 ? " disponible" : "es disponibles") : "Agotado") + '</p><div class="quick-view-cantidad"><button type="button" data-qv-restar aria-label="Disminuir cantidad">−</button><output data-qv-cantidad>1</output><button type="button" data-qv-sumar aria-label="Aumentar cantidad">+</button></div><p class="quick-view-total">Total: <strong data-qv-total>' + dinero(precio) + '</strong></p><p class="quick-view-confirmacion" aria-live="polite"></p><div class="quick-view-acciones"><button type="button" class="boton-secundario" data-qv-cerrar>Seguir comprando</button><button type="button" class="boton" data-qv-agregar>' + iconoUI("cart") + '<span>Agregar al carrito</span></button></div></div></div><div class="quick-view-detalle"><h4>Descripción</h4><p>' + escapar(p.descripcion || "Información no disponible.") + '</p>' + (detalles.length ? '<h4>Información adicional</h4><ul>' + detalles.map(d => '<li>' + escapar(Array.isArray(d) ? d.join(", ") : d) + '</li>').join("") + "</ul>" : "") + '</div>';
  const imagen = contenido.querySelector("img");
  imagen.dataset.intento = "1";
  imagen.onerror = () => manejarImagenAutomatica(imagen, p);
  let cantidad = disponibles ? 1 : 0;
  const salida = contenido.querySelector("[data-qv-cantidad]"), total = contenido.querySelector("[data-qv-total]"), aviso = contenido.querySelector(".quick-view-confirmacion"), stock = contenido.querySelector(".quick-view-stock"), sumar = contenido.querySelector("[data-qv-sumar]"), restar = contenido.querySelector("[data-qv-restar]"), agregar = contenido.querySelector("[data-qv-agregar]");
  const pintar = () => { salida.textContent = cantidad; total.textContent = dinero(precio * cantidad); stock.className = "quick-view-stock " + (disponibles ? "disponible" : "agotado"); stock.textContent = disponibles ? disponibles + " unidad" + (disponibles === 1 ? " disponible" : "es disponibles") : "Agotado"; restar.disabled = cantidad <= 1; sumar.disabled = !disponibles || cantidad >= disponibles; agregar.disabled = !disponibles || !cantidad; };
  restar.onclick = () => { cantidad = Math.max(1, cantidad - 1); pintar(); };
  sumar.onclick = () => { cantidad = Math.min(disponibles, cantidad + 1); pintar(); };
  agregar.onclick = evento => { const agregadas = agregarCantidadCarrito(p.id, cantidad, evento.currentTarget); if (!agregadas) return; cantidad = Math.min(cantidad, Math.max(0, disponibles - agregadas)); disponibles -= agregadas; aviso.textContent = agregadas + " unidad" + (agregadas === 1 ? " agregada al carrito." : "es agregadas al carrito."); pintar(); };
  contenido.querySelector("[data-qv-cerrar]").onclick = cerrarModal;
  modal("Vista rápida", contenido);
  const capa = q("#modalMarin");
  if (capa) {
    capa.__disparador = disparador || document.activeElement;
    document.body.classList.add("quick-view-abierto");
    const observar = new MutationObserver(() => { if (!q("#modalMarin")) { document.body.classList.remove("quick-view-abierto"); observar.disconnect(); } });
    observar.observe(document.body, { childList: true });
  }
  pintar();
}
function destacados() {
  const box = q("#productosDestacados");
  if (box) box.replaceChildren(...inventario().slice(0, 6).map(tarjeta))
}
function filtrarCategoria(c) {
  filtroActual = c;
  subcategoriaActual = "";
  busquedaActual = "";
  const i = q("#buscador");
  if (i) i.value = "";
  renderizarCatalogo()
}
function filtrarProductos() {
  busquedaActual = q("#buscador")?.value.trim() || "";
  renderizarCatalogo()
}
/* Interacciones locales reutilizables: sin React ni dependencias externas. */
function configurarFuseDeseo(boton, id) {
  if (!boton || boton.dataset.fuse) return;
  boton.dataset.fuse = "1";
  let reloj, restante = 4000, pausa = false;
  const activo = () => lista(CLAVE_DESEOS).includes(id);
  const pintar = (texto, clase = "") => { const deshacerActivo = clase.includes("fuse-activo"), etiqueta = deshacerActivo ? "Deshacer" : activo() ? "Quitar de la lista de deseos" : "Agregar a la lista de deseos"; boton.className = "accion deseo fuse-button accion-icono-solo " + clase; boton.setAttribute("aria-label", etiqueta); boton.setAttribute("data-tooltip", etiqueta); boton.innerHTML = iconoAccion(deshacerActivo ? "arrow" : "bookmark", "accion-icono") + '<span class="tooltip-accion" aria-hidden="true">' + etiqueta + "</span>"; queueMicrotask(() => cargarIconosLocales(boton)) };
  const terminar = () => { clearInterval(reloj); reloj = null; boton.style.removeProperty("--fuse-progress"); pintar(activo() ? "En deseos" : "Deseos", activo() ? "en-deseos" : "") };
  const deshacer = () => { restante = 4000; pintar("Deshacer", "fuse-activo"); boton.style.setProperty("--fuse-progress", "1"); reloj = setInterval(() => { if (pausa) return; restante -= 50; boton.style.setProperty("--fuse-progress", Math.max(0, restante / 4000)); if (restante <= 0) terminar() }, 50) };
  ["pointerenter", "focus"].forEach(t => boton.addEventListener(t, () => pausa = true));["pointerleave", "blur"].forEach(t => boton.addEventListener(t, () => pausa = false));
  boton.onclick = evento => { if (!sesion()) return pedirAcceso(); if (reloj) { alternar(CLAVE_DESEOS, id); terminar(); return toast("Cambio de deseos deshecho") } const agregado = alternar(CLAVE_DESEOS, id); if (agregado) { triggerClickSpark(null, { color: "#F5A524", x: evento.clientX, y: evento.clientY }); reproducirSonidoAccion() } toast(agregado ? "Guardado en deseos" : "Retirado de deseos"); deshacer() };
  pintar(activo() ? "En deseos" : "Deseos", activo() ? "en-deseos" : "")
}
function configurarHoldButton(boton, accion, etiqueta) {
  if (!boton || boton.__holdButton) return;
  boton.__holdButton = true;
  const duracion = 2000;
  let inicio = 0, marco = 0, activo = false, completado = false, teclaActiva = "";
  boton.classList.add("hold-button");
  boton.removeAttribute("onclick");
  const etiquetaProgreso = document.createElement("span");
  etiquetaProgreso.className = "hold-button-label";
  boton.replaceChildren(etiquetaProgreso);
  const pintarEtiqueta = porcentaje => { etiquetaProgreso.textContent = activo ? "Vaciando carrito... " + porcentaje + "%" : etiqueta };
  pintarEtiqueta(0);
  boton.setAttribute("aria-label", etiqueta + ". Mantén presionado durante dos segundos para confirmar.");
  const reiniciar = () => {
    cancelAnimationFrame(marco);
    activo = false;
    boton.classList.remove("hold-activo");
    boton.style.removeProperty("--hold-progress");
    if (!completado) pintarEtiqueta(0)
  };
  const completar = () => {
    if (!activo || completado) return;
    cancelAnimationFrame(marco);
    activo = false;
    completado = true;
    boton.classList.replace("hold-activo", "hold-listo");
    boton.style.setProperty("--hold-progress", "1");
    etiquetaProgreso.textContent = "Carrito vaciado";
    accion();
    setTimeout(() => {
      boton.classList.remove("hold-listo");
      boton.style.removeProperty("--hold-progress");
      completado = false;
      if (!boton.hidden && !boton.disabled) pintarEtiqueta(0)
    }, 1200)
  };
  const paso = ahora => {
    if (!activo) return;
    const progreso = Math.min(1, (ahora - inicio) / duracion);
    boton.style.setProperty("--hold-progress", progreso);
    pintarEtiqueta(Math.floor(progreso * 100));
    if (progreso < 1) marco = requestAnimationFrame(paso);
    else completar()
  };
  const iniciar = () => {
    if (activo || boton.disabled) return;
    completado = false;
    activo = true;
    inicio = performance.now();
    boton.classList.add("hold-activo");
    pintarEtiqueta(0);
    marco = requestAnimationFrame(paso)
  };
  boton.addEventListener("pointerdown", evento => {
    if (evento.pointerType === "mouse" && evento.button !== 0) return;
    evento.preventDefault();
    boton.setPointerCapture?.(evento.pointerId);
    iniciar()
  });
  ["pointerup", "pointercancel", "lostpointercapture", "pointerleave", "blur"].forEach(tipo => boton.addEventListener(tipo, reiniciar));
  boton.addEventListener("keydown", evento => {
    if (evento.key !== "Enter" && evento.key !== " ") return;
    evento.preventDefault();
    if (evento.repeat || teclaActiva) return;
    teclaActiva = evento.key;
    iniciar()
  });
  boton.addEventListener("keyup", evento => {
    if (evento.key !== teclaActiva) return;
    evento.preventDefault();
    teclaActiva = "";
    reiniciar()
  })
}
function iniciarClickSpark() { if (!q("#clickSparkMarin")) { const capa = document.createElement("div"); capa.id = "clickSparkMarin"; capa.setAttribute("aria-hidden", "true"); document.body.append(capa) } }
function triggerClickSpark(origen, opciones = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  iniciarClickSpark();
  const capa = q("#clickSparkMarin"), caja = origen?.getBoundingClientRect?.(), x = Number.isFinite(opciones.x) ? opciones.x : caja ? caja.left + caja.width / 2 : innerWidth / 2, y = Number.isFinite(opciones.y) ? opciones.y : caja ? caja.top + caja.height / 2 : innerHeight / 2, total = Math.max(1, Math.min(12, opciones.count || 8)), radio = opciones.radius || 30, tamano = opciones.size || 14, colorSolicitado = opciones.color || "#3159B8", color = ["#22C55E", "#0F969C", "#0C7075", "#6DA5C0"].includes(String(colorSolicitado).toUpperCase()) ? "#3159B8" : colorSolicitado, duracion = opciones.duration || 500;
  if (!capa) return;
  for (let i = 0; i < total; i++) { const chispa = document.createElement("i"), angulo = i * (Math.PI * 2 / total); chispa.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + tamano + "px;--sx:" + Math.cos(angulo) * radio + "px;--sy:" + Math.sin(angulo) * radio + "px;--spark:" + color + ";--spark-duration:" + duracion + "ms"; capa.append(chispa); chispa.addEventListener("animationend", () => chispa.remove(), { once: true }) }
}
function celebrarFacturacion() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || q("#celebracionMarin")) return;
  const capa = document.createElement("div"); capa.id = "celebracionMarin"; capa.setAttribute("aria-hidden", "true"); document.body.append(capa);
  const colores = ["#3159B8", "#A6CFFF", "#F5A524", "#DCEBFF"];
  for (let i = 0; i < 42; i++) { const pieza = document.createElement("i"); pieza.style.cssText = "left:" + (8 + Math.random() * 84) + "vw;--celebracion-x:" + ((Math.random() - .5) * 34) + "vw;--celebracion-y:" + (42 + Math.random() * 42) + "vh;--celebracion-rot:" + (180 + Math.random() * 540) + "deg;--celebracion-delay:" + Math.round(Math.random() * 240) + "ms;--celebracion-color:" + colores[i % colores.length]; capa.append(pieza) }
  setTimeout(() => capa.remove(), 2400)
}
function iniciarSelectCategorias() { document.querySelectorAll(".buscador-global select[name=categoria]").forEach(select => { if (select.dataset.custom) return; select.dataset.custom = "1"; const ui = document.createElement("div"); ui.className = "custom-category-select"; ui.innerHTML = '<button type="button" aria-haspopup="listbox" aria-expanded="false"><span>☰</span><b></b><i>⌄</i></button><div role="listbox" hidden></div>'; const disparador = ui.querySelector("button"), listaUi = ui.querySelector("[role=listbox]"), actualizar = () => { disparador.querySelector("b").textContent = select.selectedOptions[0].textContent; listaUi.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x.dataset.valor === select.value)) };[...select.options].forEach(op => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "option"); b.dataset.valor = op.value; b.textContent = op.textContent; b.onclick = () => { select.value = b.dataset.valor; select.dispatchEvent(new Event("change")); listaUi.hidden = true; disparador.setAttribute("aria-expanded", "false"); actualizar() }; listaUi.append(b) }); disparador.onclick = () => { listaUi.hidden = !listaUi.hidden; disparador.setAttribute("aria-expanded", String(!listaUi.hidden)) }; disparador.onkeydown = e => { if (e.key === "Escape") { listaUi.hidden = true; disparador.setAttribute("aria-expanded", "false") } }; select.after(ui); actualizar(); document.addEventListener("pointerdown", e => { if (!ui.contains(e.target)) { listaUi.hidden = true; disparador.setAttribute("aria-expanded", "false") } }) }) }
function iniciarBranchedMenu() { const ramas = { "repuestos-refrigeradora": ["Motores y ventiladores", "Capacitores", "Relays y protectores", "Filtros"], "repuestos-estufa": ["Quemadores", "Válvulas y reguladores", "Parrillas y accesorios"], "repuestos-lavadora": ["Bombas de desagüe", "Tarjetas y motores", "Suspensiones", "Sensores y switches"], "repuestos-secadora": ["Ignitores y resistencias", "Correas y poleas", "Sensores y filtros"], ferreteria: ["Herramientas manuales", "Dados y llaves", "Accesorios eléctricos"], equipos: ["Estufas", "Lavadoras", "Equipos comerciales"] }; document.querySelectorAll(".sidebar-categorias").forEach(bar => { if (bar.dataset.branched) return; bar.dataset.branched = "1"; const cerrarOtros = actual => bar.querySelectorAll(".branch-group.abierto").forEach(g => { if (g !== actual) { g.classList.remove("abierto"); g.nextElementSibling.hidden = true; g.querySelector(".branch-toggle").setAttribute("aria-expanded", "false") } });[...bar.querySelectorAll("a,button[data-categoria]")].forEach(item => { const cat = item.dataset.categoria || new URL(item.href || location.href, location.href).searchParams.get("categoria"); if (!ramas[cat]) return; const grupo = document.createElement("div"), toggle = document.createElement("button"), hijos = document.createElement("div"); grupo.className = "branch-group"; toggle.className = "branch-toggle"; toggle.type = "button"; toggle.textContent = "⌄"; toggle.setAttribute("aria-label", "Mostrar subcategorías"); toggle.setAttribute("aria-expanded", "false"); hijos.className = "branch-children"; hijos.hidden = true; item.before(grupo); grupo.append(item, toggle); grupo.after(hijos); ramas[cat].filter(nombre => inventario().some(p => p.categoria === cat && subcategoriaProducto(p) === nombre)).forEach(nombre => { const h = document.createElement("button"); h.type = "button"; h.textContent = nombre; h.onclick = () => { hijos.querySelectorAll("button").forEach(b => b.classList.toggle("seleccionada", b === h)); if (q("#listaProductos")) { filtroActual = cat; subcategoriaActual = nombre; busquedaActual = ""; q("#buscador").value = ""; renderizarCatalogo() } else location.href = "productos.html?categoria=" + encodeURIComponent(cat) + "&subcategoria=" + encodeURIComponent(nombre); }; hijos.append(h) }); toggle.onclick = e => { e.stopPropagation(); const abrir = hijos.hidden; cerrarOtros(grupo); hijos.hidden = !abrir; grupo.classList.toggle("abierto", abrir); toggle.setAttribute("aria-expanded", String(abrir)) }; if (cat === filtroActual) { hijos.hidden = false; grupo.classList.add("abierto"); toggle.setAttribute("aria-expanded", "true") } }) }) }
document.addEventListener("DOMContentLoaded", () => { iniciarClickSpark(); iniciarBranchedMenu(); queueMicrotask(iniciarSelectCategorias) });
function iconoCerrar(clase = "") { return '<svg class="icono-cerrar ' + clase + '" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18"/></svg>'; }
function normalizarBotonesCerrar(contenedor = document) {
  contenedor.querySelectorAll(".cerrar-modal,.quitar-guardado,.drawer-carrito-cerrar,[data-drawer-eliminar]").forEach(boton => {
    if (!boton.querySelector(".icono-cerrar")) boton.innerHTML = iconoCerrar();
  });
}
function cerrarModal() {
  const capa = q("#modalMarin");
  if (!capa) return;
  const disparador = capa.__disparador;
  capa.remove();
  disparador?.focus?.();
}
function modal(titulo, contenido) {
  const disparador = document.activeElement;
  cerrarModal();
  const e = document.createElement("div");
  e.id = "modalMarin";
  e.className = "modal-marino";
  e.__disparador = disparador;
  e.innerHTML = '<div class="modal-caja" role="dialog" aria-modal="true" aria-labelledby="tituloModalMarin"><header class="modal-cabecera"><h2 id="tituloModalMarin"></h2><button class="cerrar-modal" type="button" aria-label="Cerrar ventana">' + iconoCerrar() + '</button></header><div class="modal-contenido"></div></div>';
  e.querySelector("h2").textContent = titulo;
  e.querySelector(".modal-contenido").append(contenido);
  e.querySelector(".cerrar-modal").onclick = cerrarModal;
  e.onclick = evento => { if (evento.target === e) cerrarModal() };
  e.onkeydown = evento => { if (evento.key === "Escape") cerrarModal() };
  document.body.append(e);
  normalizarBotonesCerrar(e);
  requestAnimationFrame(() => e.querySelector(".cerrar-modal").focus());
}
function resenasLegacy(id) {
  const p = producto(id), datos = leer(CLAVE_COMENTARIOS, {}), c = Array.isArray(datos[id]) ? datos[id] : [], box = document.createElement("div"), listaE = document.createElement("div");
  listaE.className = "lista-comentarios";
  if (!c.length) listaE.innerHTML = "<p>Aún no hay reseñas. Sé la primera persona en opinar.</p>";
  c.forEach(x => {
    const a = document.createElement("article");
    a.innerHTML = "<strong></strong><small></small><p></p>";
    a.querySelector("strong").textContent = x.nombre;
    a.querySelector("small").textContent = x.fecha;
    a.querySelector("p").textContent = x.texto;
    listaE.append(a)
  });
  const f = document.createElement("form");
  f.className = "form-resena";
  f.innerHTML = '<label>Tu nombre<input name="nombre" required maxlength="50"></label><label>Tu comentario<textarea name="texto" required maxlength="500"></textarea></label><button>Publicar comentario</button>';
  f.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(f), todos = leer(CLAVE_COMENTARIOS, {});
    todos[id] = [...(todos[id] || []), { nombre: fd.get("nombre").trim(), texto: fd.get("texto").trim(), fecha: new Intl.DateTimeFormat("es-PA", { dateStyle: "medium" }).format(new Date()) }];
    guardar(CLAVE_COMENTARIOS, todos);
    resenas(id);
    toast("Comentario publicado")
  };
  const h = document.createElement("p");
  h.textContent = p.nombre;
  box.append(h, listaE, f);
  modal("Comentarios y reseñas", box)
}
function perfilBasicoLegacy() {
  const box = document.createElement("div");
  [["Favoritos", CLAVE_FAVORITOS], ["Lista de deseos", CLAVE_DESEOS]].forEach(x => {
    const s = document.createElement("section"), ids = lista(x[1]);
    s.innerHTML = "<h3>" + x[0] + "</h3>";
    if (!ids.length) s.innerHTML += "<p>No tienes productos guardados.</p>";
    ids.map(producto).filter(Boolean).forEach(p => {
      const a = document.createElement("a");
      a.href = "productos.html?buscar=" + encodeURIComponent(p.id);
      a.textContent = p.nombre + " — " + dinero(precioEfectivo(p));
      s.append(a)
    });
    box.append(s)
  });
  modal("Mi perfil · Favoritos y deseos", box)
}
function configurarCatalogo() {
  if (!q("#listaProductos")) return;
  const p = new URLSearchParams(location.search);
  filtroActual = p.get("categoria") || "todos";
  subcategoriaActual = p.get("subcategoria") || "";
  if (filtroActual !== "todos") document.querySelectorAll(".branch-group").forEach(grupo => { if (grupo.querySelector('[data-categoria="' + filtroActual + '"]') && !grupo.classList.contains("abierto")) grupo.querySelector(".branch-toggle")?.click() });
  busquedaActual = p.get("buscar") || "";
  const i = q("#buscador");
  if (i) {
    i.value = busquedaActual;
    i.oninput = filtrarProductos
  } renderizarCatalogo()
}
const iconoUI = (nombre, clase = "") => { const paths = { menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/>', user: '<circle cx="12" cy="8" r="3"/><path d="M5 20c.8-3.3 3.1-5 7-5s6.2 1.7 7 5"/>', heart: '<path d="M20.8 4.6a5.4 5.4 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7L12 21l8.8-8.7a5.4 5.4 0 0 0 0-7.7Z"/>', cart: '<path d="M3 4h2l2.2 11h10.9l2-8H6.2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>', fridge: '<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M6 11h12M10 7v1M10 15v1"/>', flame: '<path d="M12 21c4 0 6-2.8 6-6.1 0-4-3.4-5.4-3-10.9-4.5 2.5-7 6.5-7 10.5C8 18.1 9.6 21 12 21Z"/>', washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M7 7h.01M10 7h.01"/>', tool: '<path d="m14.7 6.3 3-3a4 4 0 0 1-5.1 5.1L5 16l-2 4 4-2 7.6-7.6a4 4 0 0 1 5.1-5.1l-3 3"/>', home: '<path d="m3 11 9-8 9 8v9H3Z"/><path d="M9 21v-6h6v6"/>', truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>', shield: '<path d="M12 3 4.5 6v5.2c0 4.5 3.1 7.6 7.5 9.8 4.4-2.2 7.5-5.3 7.5-9.8V6Z"/><path d="m9 12 2 2 4-4"/>', check: '<path d="m5 12 4 4L19 6"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.1 2.1-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-3v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-2.1-2.1.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H5v-3h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 2.1-2.1.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V3.5h3v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 2.1 2.1-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v3h-.2a1.7 1.7 0 0 0-1.6 1Z"/>', pause: '<path d="M8 5v14M16 5v14"/>', play: '<path d="m8 5 11 7-11 7Z"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>' }; return '<svg class="icon-ui ' + clase + '" aria-hidden="true" viewBox="0 0 24 24">' + (paths[nombre] || paths.tool) + '</svg>' };
function iconoAccion(nombre, clase = "") {
  const rutas = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
    bookmark: '<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4Z"/>',
    chat: '<path d="M5 5.5A3.5 3.5 0 0 1 8.5 2h7A3.5 3.5 0 0 1 19 5.5v5A3.5 3.5 0 0 1 15.5 14H11l-4.5 4v-4A3.5 3.5 0 0 1 5 10.5Z"/><path d="M9 8h6M9 11h4"/>',
    box: '<path d="m3 8 9-5 9 5-9 5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c.7-3.1 2.7-5 6-5s5.3 1.9 6 5M16 5a3 3 0 0 1 0 6M17 15c2.3.1 3.7 1.7 4 4"/>',
    logout: '<path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
    phone: '<path d="M5 3h4l2 5-3 2c1.4 2.7 3.3 4.6 6 6l2-3 5 2v4c-8.4.5-16.5-7.6-16-16Z"/>',
    print: '<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/><path d="M17 12h.01"/>',
    fileDownload: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M12 10v7m0 0-3-3m3 3 3-3M8 21h8"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="m6 14 6-6 6 6"/>'
  };
  if (!rutas[nombre]) return iconoUI(nombre, clase);
  return '<svg class="icon-ui ' + clase + '" aria-hidden="true" viewBox="0 0 24 24">' + rutas[nombre] + '</svg>';
}
const ARCHIVOS_ICONOS = { "repuestos-refrigeradora": "refrigeradora", "repuestos-estufa": "estufa", "repuestos-lavadora": "lavadora", "repuestos-secadora": "secadora", ferreteria: "ferreteria", equipos: "linea-blanca" };
const cacheIconosLocales = new Map();
const ARCHIVOS_GRAFICOS_LOCALES = new Set(["imagenes/iconos/Whirlpool.svg", "imagenes/iconos/buscador.webp", "imagenes/iconos/carrito-agregado.webp", "imagenes/iconos/carrito-agregar.webp", "imagenes/iconos/carrito-lleno.webp", "imagenes/iconos/carrito-vacio.webp", "imagenes/iconos/carrito.webp", "imagenes/iconos/correo.webp", "imagenes/iconos/deseos.webp", "imagenes/iconos/drija.webp", "imagenes/iconos/entrega.webp", "imagenes/iconos/estufa.webp", "imagenes/iconos/favoritos.webp", "imagenes/iconos/ferreteria.webp", "imagenes/iconos/flecha.webp", "imagenes/iconos/garantia.webp", "imagenes/iconos/general-electric.webp", "imagenes/iconos/guardar-pdf.webp", "imagenes/iconos/imprimir.webp", "imagenes/iconos/inventario.webp", "imagenes/iconos/lavadora.webp", "imagenes/iconos/lg.svg", "imagenes/iconos/linea-blanca.webp", "imagenes/iconos/luna.svg", "imagenes/iconos/mabe.webp", "imagenes/iconos/nisato.webp", "imagenes/iconos/pausar.svg", "imagenes/iconos/refrigeradora.webp", "imagenes/iconos/reproducir.svg", "imagenes/iconos/resenas.webp", "imagenes/iconos/sabaf.svg", "imagenes/iconos/samsung.svg", "imagenes/iconos/secadora.webp", "imagenes/iconos/sol.svg", "imagenes/iconos/sonido-activado.webp", "imagenes/iconos/sonido-desactivado.webp", "imagenes/iconos/soporte.webp", "imagenes/iconos/truper.webp", "imagenes/iconos/ubicacion.webp", "imagenes/iconos/usuario.webp", "imagenes/iconos/volver-inicio.webp", "imagenes/iconos/whatsapp.webp", "imagenes/pagos/contra-entrega.webp", "imagenes/pagos/mastercard.svg", "imagenes/pagos/paypal.svg", "imagenes/pagos/transferencia.webp", "imagenes/pagos/visa.svg", "imagenes/pagos/yappy.webp"]);
const FORMATOS_ICONO = ["png", "webp", "svg", "gif", "jpg", "jpeg"];
function buscarArchivoLocal(carpeta, nombre) {
  const clave = carpeta + "/" + nombre;
  if (cacheIconosLocales.has(clave)) return cacheIconosLocales.get(clave);
  const tarea = new Promise(resolver => {
    const nombreTexto = String(nombre || "");
    const extensionExplicita = nombreTexto.match(/\.(png|webp|svg|gif|jpe?g)$/i);
    const rutas = (extensionExplicita
      ? ["imagenes/" + carpeta + "/" + nombreTexto]
      : FORMATOS_ICONO.map(extension => "imagenes/" + carpeta + "/" + nombreTexto + "." + extension)).map(rutaImagenOptimizada).filter((ruta, i, a) => ARCHIVOS_GRAFICOS_LOCALES.has(ruta) && a.indexOf(ruta) === i);
    let indice = 0;
    const probar = () => {
      if (indice >= rutas.length) return resolver("");
      const ruta = rutas[indice++];
      const prueba = new Image();
      prueba.onload = () => resolver(ruta);
      prueba.onerror = probar;
      prueba.src = ruta;
    };
    probar();
  });
  cacheIconosLocales.set(clave, tarea);
  return tarea;
}
function nombreIconoLocal(svg) { if (svg.dataset.iconoLocal) return svg.dataset.iconoLocal; const categoria = svg.closest("[data-categoria]")?.dataset.categoria || svg.closest("[data-cat]")?.dataset.cat || svg.closest("[data-category-card]")?.dataset.categoryCard; if (categoria && ARCHIVOS_ICONOS[categoria]) return ARCHIVOS_ICONOS[categoria]; const contenedor = svg.closest("button,a,div,span") || svg.parentElement, texto = (contenedor?.getAttribute("aria-label") || contenedor?.textContent || "").toLowerCase(); if (svg.closest(".buscador-global")) return "buscador"; if (svg.closest("#btnPerfilUsuario")) return "usuario"; if (svg.closest(".cart-pill") || svg.closest(".agregar")) return "carrito"; if (svg.closest('[data-recibo="print"]')) return "imprimir"; if (svg.closest('[data-recibo="pdf"]')) return "guardar-pdf"; if (svg.closest('a[href*="favoritos"]')) return "favoritos"; if (svg.closest(".deseo.fuse-activo")) return ""; if (svg.closest(".deseo") || texto.includes("deseo")) return "deseos"; if (svg.closest(".resena")) return "resenas"; if (svg.closest(".footer-social")) return texto.includes("whatsapp") ? "whatsapp" : texto.includes("correo") ? "correo" : "ubicacion"; if (svg.closest(".footer-mapa")) return "flecha"; if (svg.closest("#volverArriba")) return "volver-inicio"; if (svg.closest(".footer-service-strip")) return texto.includes("entrega") ? "entrega" : texto.includes("asesoría") ? "soporte" : "garantia"; if (svg.closest(".marcas-reales")) return texto.includes("reproducir") ? "reproducir" : "pausar"; if (texto.includes("inventario")) return "inventario"; return "" }
function sustituirIconoLocal(svg, nombre, ruta) {
  const imagen = document.createElement("img"), estilo = getComputedStyle(svg);
  imagen.className = "icono-archivo-local " + [...svg.classList].filter(clase => clase !== "icon-ui").join(" ");
  imagen.alt = "";
  imagen.setAttribute("aria-hidden", "true");
  imagen.dataset.iconoLocal = nombre;
  imagen.style.width = estilo.width;
  imagen.style.height = estilo.height;
  imagen.onload = () => { if (svg.isConnected) svg.replaceWith(imagen) };
  imagen.src = ruta;
}
function cargarIconosLocales(raiz = document) { raiz.querySelectorAll("svg.icon-ui:not([data-icono-local-listo])").forEach(svg => { const nombre = nombreIconoLocal(svg); svg.dataset.iconoLocalListo = "1"; if (!nombre) return; buscarArchivoLocal("iconos", nombre).then(ruta => { if (ruta && svg.isConnected) sustituirIconoLocal(svg, nombre, ruta) }) }); raiz.querySelectorAll("[data-logo-pago]:not([data-logo-local-listo])").forEach(contenedor => { contenedor.dataset.logoLocalListo = "1"; buscarArchivoLocal("pagos", contenedor.dataset.logoPago).then(ruta => { if (!ruta || !contenedor.isConnected) return; const imagen = document.createElement("img"); imagen.src = ruta; imagen.alt = contenedor.dataset.logoPago; imagen.dataset.iconoLocal = contenedor.dataset.logoPago; contenedor.querySelectorAll("img").forEach(img => img.remove()); contenedor.querySelector(".texto-logo-pago")?.setAttribute("hidden", ""); contenedor.prepend(imagen); contenedor.classList.add("logo-pago-personalizado") }) }) }
function logoPago(nombre, texto, detalle = "") { return '<span class="logo-pago" data-logo-pago="' + nombre + '"><span class="texto-logo-pago">' + texto + (detalle ? " <small>" + detalle + "</small>" : "") + "</span></span>" }
function prepararRecursosLocales() { cargarIconosLocales(); new MutationObserver(registros => registros.forEach(registro => registro.addedNodes.forEach(nodo => { if (nodo.nodeType === 1) cargarIconosLocales(nodo.parentElement || nodo) }))).observe(document.body, { childList: true, subtree: true }) }
function insertarLogosPagoCheckout() { document.querySelectorAll('select[name="metodo"]').forEach(select => { if (select.parentElement?.querySelector(".logos-pago-checkout")) return; const caja = document.createElement("div"); caja.className = "logos-pago-checkout"; caja.setAttribute("aria-label", "Métodos de pago disponibles"); caja.innerHTML = logoPago("yappy", "Yappy") + logoPago("transferencia", "Transferencia") + logoPago("paypal", "PayPal", "Sandbox") + logoPago("visa", "Tarjeta") + logoPago("contra-entrega", "Contra entrega"); select.parentElement?.append(caja); cargarIconosLocales(caja) }) }
function normalizarCarruselMarcas() { const seccion = q(".marcas-reales"), lista = seccion?.querySelector("p"); if (!lista || lista.dataset.logos) return; const marcas = [{ nombre: "Whirlpool", archivo: "Whirlpool" }, { nombre: "LG", archivo: "lg" }, { nombre: "Samsung", archivo: "samsung" }, { nombre: "Sabaf", archivo: "sabaf" }, { nombre: "Nisato", archivo: "nisato" }, { nombre: "Mabe", archivo: "mabe" }, { nombre: "Truper", archivo: "truper" }, { nombre: "Drija", archivo: "drija" }]; lista.dataset.logos = "1"; const tarjetas = [...marcas, ...marcas].map((marca, indice) => '<span class="marca-carrusel" data-marca="' + marca.archivo + '" aria-label="' + marca.nombre + '"' + (indice >= marcas.length ? ' aria-hidden="true"' : '') + '><b>' + marca.nombre + '</b></span>').join(""); lista.innerHTML = tarjetas; lista.querySelectorAll(".marca-carrusel").forEach(tarjeta => buscarArchivoLocal("iconos", tarjeta.dataset.marca).then(ruta => { if (!ruta || !tarjeta.isConnected) return; const imagen = document.createElement("img"); imagen.src = ruta; imagen.alt = tarjeta.getAttribute("aria-label") || ""; tarjeta.prepend(imagen); tarjeta.querySelector("b")?.setAttribute("hidden", "") })); const boton = seccion.querySelector("button"); if (boton) { boton.setAttribute("aria-label", "Pausar movimiento de marcas"); boton.title = "Pausar movimiento de marcas"; boton.onclick = e => { const pausado = seccion.classList.toggle("pausado"); e.currentTarget.setAttribute("aria-label", pausado ? "Reanudar movimiento de marcas" : "Pausar movimiento de marcas"); e.currentTarget.title = e.currentTarget.getAttribute("aria-label"); e.currentTarget.innerHTML = iconoUI(pausado ? "play" : "pause"); cargarIconosLocales(e.currentTarget.parentElement) } } }
function normalizarIconosUI() {
  document.querySelectorAll(".buscador-global > button[type=submit]").forEach(boton => boton.innerHTML = iconoUI("search"));
  document.querySelectorAll(".limpiar-busqueda").forEach(boton => { boton.textContent = "×"; boton.setAttribute("aria-label", "Limpiar búsqueda") });
}
function normalizarPieComercial() {
  const footer = q(".site-footer");
  if (!footer?.dataset.comercial) return;
  const nombre = footer.querySelector(".footer-logo strong");
  if (nombre) nombre.textContent = "Repuestos y Servicios Marín";
  const pagos = footer.querySelector(".footer-payments");
  if (pagos) pagos.innerHTML = '<span>Pagos disponibles</span>' + logoPago("yappy", "Yappy") + logoPago("transferencia", "Transferencia") + logoPago("paypal", "PayPal", "Sandbox") + logoPago("visa", "Tarjeta") + logoPago("mastercard", "Mastercard") + logoPago("contra-entrega", "Contra entrega");
  const iconos = ["phone", "mail", "pin"];
  footer.querySelectorAll(".footer-social a").forEach((enlace, indice) => enlace.innerHTML = iconoAccion(iconos[indice] || "phone"));
  footer.querySelector(".footer-mapa")?.querySelector(".icon-ui")?.replaceWith(Object.assign(document.createElement("span"), { innerHTML: iconoAccion("arrow") }).firstChild);
  footer.querySelector("#volverArriba")?.querySelector(".icon-ui")?.replaceWith(Object.assign(document.createElement("span"), { innerHTML: iconoAccion("up") }).firstChild);
  const volver = footer.querySelector("#volverArriba");
  if (volver) { volver.innerHTML = iconoAccion("up"); volver.setAttribute("aria-label", "Volver al inicio"); volver.title = "Volver al inicio"; }
  const pieFinal = footer.querySelector(".footer-bottom");
  if (pieFinal && !pieFinal.querySelector(".footer-creditos")) pieFinal.insertAdjacentHTML("beforeend", '<small class="footer-creditos">Realizado por Danilo Vásquez y Jesús Beker</small>');
  cargarIconosLocales(footer);
}
function aplicarInterfazComercial() {
  const categorias = { "repuestos-refrigeradora": "fridge", "repuestos-estufa": "flame", "repuestos-lavadora": "washer", "repuestos-secadora": "washer", ferreteria: "tool", equipos: "home" }, beneficios = { truck: "entrega", tool: "soporte", shield: "pagos-seguros", check: "garantia", settings: "ferreteria" };
  document.querySelectorAll(".sidebar-categorias h2").forEach(h => {
    if (h.querySelector(".category-menu-icon")) return;
    h.insertAdjacentHTML("afterbegin", iconoUI("menu", "category-menu-icon"));
  });
  document.querySelectorAll(".sidebar-categorias [data-categoria],.sidebar-categorias a[href*='categoria=']").forEach(item => {
    const categoria = item.dataset.categoria || new URL(item.href || location.href, location.href).searchParams.get("categoria");
    if (!categorias[categoria] || item.querySelector(".category-icon,.icono-archivo-local")) return;
    item.insertAdjacentHTML("afterbegin", iconoUI(categorias[categoria], "category-icon"));
  });
  document.querySelectorAll("[data-category-card]").forEach(card => { const icono = card.querySelector("span"); if (icono && !icono.dataset.iconizado) { icono.dataset.iconizado = "1"; icono.innerHTML = iconoUI(categorias[card.dataset.categoryCard]) } });
  document.querySelectorAll("[data-benefit-icon]").forEach(card => { if (card.querySelector(".icon-ui")) return; card.insertAdjacentHTML("afterbegin", iconoUI(card.dataset.benefitIcon)); const icono = card.querySelector(".icon-ui"); if (icono) icono.dataset.iconoLocal = beneficios[card.dataset.benefitIcon] || "" });
  const perfil = q("#btnPerfilUsuario");
  if (perfil && !perfil.querySelector(".icon-ui")) perfil.insertAdjacentHTML("afterbegin", iconoUI("user"));
  document.querySelectorAll('a[href*="favoritos"]').forEach(a => { if (!a.querySelector(".icon-ui")) a.innerHTML = iconoUI("heart") + "<span>Favoritos</span>" });
  document.querySelectorAll(".cart-pill").forEach(a => { if (!a.querySelector(".icono-carrito-estado")) { const contadorActual = a.querySelector("#contadorCarrito")?.outerHTML || '<b id="contadorCarrito">0</b>'; a.innerHTML = '<img class="icono-carrito-estado" alt="" aria-hidden="true"><span class="icono-carrito-respaldo" hidden>' + iconoUI("cart") + '</span><span>Carrito</span>' + contadorActual } });
  actualizarIconosCabeceraCarrito();
  document.querySelectorAll(".buscador-global > button[type=submit]").forEach(b => b.innerHTML = iconoUI("search"));
}
const CLAVE_TEMA = "temaMarin";
function fallbackIconoTema(nombre) {
  const ruta = nombre === "luna" ? '<path d="M20 15.6A8.2 8.2 0 0 1 8.4 4 8.2 8.2 0 1 0 20 15.6Z"/>' : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>';
  return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3159B8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ruta + '</svg>');
}
function actualizarIconoTema(boton, oscuro, animar) {
  const nombre = oscuro ? "luna" : "sol";
  let imagen = boton.querySelector(".tema-icono");
  if (!imagen) {
    imagen = document.createElement("img");
    imagen.className = "tema-icono";
    imagen.alt = "";
    imagen.setAttribute("aria-hidden", "true");
    boton.replaceChildren(imagen);
  }
  if (imagen.dataset.iconoTema !== nombre) {
    imagen.dataset.iconoTema = nombre;
    imagen.dataset.fallbackActivo = "";
    buscarArchivoLocal("iconos", nombre).then(ruta => {
      if (!imagen.isConnected || imagen.dataset.iconoTema !== nombre) return;
      imagen.onerror = () => { if (imagen.dataset.fallbackActivo !== "1") { imagen.dataset.fallbackActivo = "1"; imagen.src = fallbackIconoTema(nombre) } };
      imagen.src = ruta || fallbackIconoTema(nombre);
    });
    if (animar) {
      imagen.classList.remove("tema-icono--cambiando");
      void imagen.offsetWidth;
      imagen.classList.add("tema-icono--cambiando");
    }
  }
}
function aplicarTema(tema) {
  const oscuro = tema === "oscuro";
  document.documentElement.dataset.tema = oscuro ? "oscuro" : "claro";
  localStorage.setItem(CLAVE_TEMA, oscuro ? "oscuro" : "claro");
  const boton = q("#btnTemaMarin");
  if (!boton) return;
  actualizarIconoTema(boton, oscuro, boton.dataset.temaInicializado === "1");
  boton.dataset.temaInicializado = "1";
  boton.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
  boton.setAttribute("aria-pressed", String(oscuro));
  boton.title = oscuro ? "Activar modo claro" : "Activar modo oscuro";
}
function iniciarTemaYFooter() { aplicarTema(localStorage.getItem(CLAVE_TEMA) || "claro"); const acciones = q(".header-actions"); if (acciones && !q("#btnTemaMarin")) { const boton = document.createElement("button"); boton.type = "button"; boton.id = "btnTemaMarin"; boton.className = "boton-tema"; boton.onclick = () => aplicarTema(document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro"); acciones.prepend(boton); aplicarTema(document.documentElement.dataset.tema) } const footer = q(".site-footer"); if (!footer || footer.dataset.comercial) return; footer.dataset.comercial = "1"; footer.innerHTML = '<div class="footer-main"><section class="footer-identidad"><a class="footer-logo" href="index.html"><video autoplay loop muted playsinline disablePictureInPicture><source src="imagenes/logo.mp4" type="video/mp4"></video><span><strong>Repuestos y<br>Servicios Marín</strong><small>Repuestos, ferretería y línea blanca</small></span></a><p>Soluciones para reparar, mantener y equipar en La Chorrera y Panamá Oeste.</p><div class="footer-social"><a aria-label="WhatsApp" href="https://wa.me/50764211399" target="_blank" rel="noopener">' + iconoUI("whatsapp") + '</a><a aria-label="Correo electrónico" href="mailto:rep.marin70@gmail.com">' + iconoUI("mail") + '</a><a aria-label="Ubicación" href="https://maps.app.goo.gl/EkPD5nxQ7MdExwkx9" target="_blank" rel="noopener">' + iconoUI("pin") + '</a></div></section><section><h3>Categorías</h3><a href="productos.html?categoria=repuestos-refrigeradora">Refrigeradoras</a><a href="productos.html?categoria=repuestos-estufa">Estufas</a><a href="productos.html?categoria=repuestos-lavadora">Lavadoras</a><a href="productos.html?categoria=repuestos-secadora">Secadoras</a><a href="productos.html?categoria=ferreteria">Ferretería</a><a href="productos.html?categoria=equipos">Equipos y línea blanca</a></section><section><h3>Atención al cliente</h3><button type="button" id="btnFooterPerfil">Mi cuenta</button><a href="productos.html">Catálogo</a><a href="carrito.html">Mi carrito</a><a href="contacto.html#formularioCompra">Métodos de pago</a><a href="contacto.html">Contacto y ubicación</a></section><section><h3>Información comercial</h3><p>19 B Nte. 355-7, La Chorrera, Panamá Oeste</p><a href="tel:+50764211399">+507 6421-1399</a><a href="https://wa.me/50764211399" target="_blank" rel="noopener">WhatsApp comercial</a><a href="mailto:rep.marin70@gmail.com">rep.marin70@gmail.com</a><p>Lun-Vie 8:30 AM – 6:00 PM<br>Sáb 9:00 AM – 5:00 PM</p><a class="footer-mapa" href="https://maps.app.goo.gl/EkPD5nxQ7MdExwkx9" target="_blank" rel="noopener">Ver ubicación en Maps ' + iconoUI("arrow") + '</a></section></div><div class="footer-payments"><span>Pagos disponibles</span><b>Yappy</b><b>Transferencia</b><b>PayPal <small>Sandbox</small></b><b>Tarjeta</b><b>Contra entrega</b></div><div class="footer-bottom"><small>© 2026 Repuestos y Servicios Marín. Todos los derechos reservados.</small><button type="button" id="volverArriba">Volver al inicio ' + iconoUI("up") + '</button></div>'; q("#btnFooterPerfil").onclick = perfil; q("#volverArriba").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" }); if (!q(".beneficios") && !q(".footer-service-strip")) footer.insertAdjacentHTML("beforebegin", '<section class="footer-service-strip"><div>' + iconoUI("truck") + '<span><strong>Entrega local</strong><small>Coordinación en La Chorrera</small></span></div><div>' + iconoUI("tool") + '<span><strong>Asesoría técnica</strong><small>Te ayudamos a elegir</small></span></div><div>' + iconoUI("shield") + '<span><strong>Compra confiable</strong><small>Métodos de pago disponibles</small></span></div></section>'); if (location.pathname.endsWith("index.html") || location.pathname.endsWith("/")) { const marcas = document.createElement("section"); marcas.className = "marcas-reales"; marcas.innerHTML = '<div><span>Marcas presentes en el inventario</span><button type="button" aria-label="Pausar movimiento de marcas">' + iconoUI("pause") + '</button></div><p><b>Mabe</b><b>Whirlpool</b><b>LG</b><b>Samsung</b><b>Sabaf</b><b>Truper</b></p>'; footer.before(marcas); marcas.querySelector("button").onclick = e => { marcas.classList.toggle("pausado"); e.currentTarget.innerHTML = iconoUI(marcas.classList.contains("pausado") ? "play" : "pause") } } }
const CLAVE_BUSQUEDAS = "busquedasRecientesMarin";
const SINONIMOS_BUSQUEDA = { nevera: ["refrigeradora", "refrigerador", "frigorifico"], refrigeradora: ["nevera", "refrigerador", "frigorifico"], bomba: ["desague", "drenaje", "agua"], desague: ["bomba", "drenaje"], drenaje: ["bomba", "desague"], correa: ["banda"], banda: ["correa"], tarjeta: ["placa", "modulo", "electronica"], placa: ["tarjeta", "modulo", "electronica"], modulo: ["tarjeta", "placa", "electronica"], switch: ["seguro", "puerta", "lid lock"], ignitor: ["encendedor"], encendedor: ["ignitor"] };
function normalizarBusqueda(valor) { return String(valor || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ") }
function distanciaLevenshtein(a, b) { if (a === b) return 0; if (!a || !b) return Math.max(a.length, b.length); let previa = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const actual = [i]; for (let j = 1; j <= b.length; j++) actual[j] = Math.min(actual[j - 1] + 1, previa[j] + 1, previa[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); previa = actual } return previa[b.length] }
function categoriaBusqueda(categoria) { return ({ "repuestos-refrigeradora": "Refrigeradoras", "repuestos-estufa": "Estufas", "repuestos-lavadora": "Lavadoras", "repuestos-secadora": "Secadoras", ferreteria: "Ferretería", equipos: "Equipos y línea blanca" })[categoria] || categoria }
function terminosBusqueda(consulta) { const base = normalizarBusqueda(consulta).split(" ").filter(Boolean), extra = base.flatMap(t => SINONIMOS_BUSQUEDA[t] || []); return [...new Set([...base, ...extra.map(normalizarBusqueda)])] }
function puntuarProductoBusqueda(producto, consulta, categoria) { const q = normalizarBusqueda(consulta), terminos = terminosBusqueda(q), nombre = normalizarBusqueda(producto.nombre), codigo = normalizarBusqueda([producto.id, producto.codParte, producto.codigoBarras].join(" ")), descripcion = normalizarBusqueda(producto.descripcion), cat = normalizarBusqueda(categoriaBusqueda(producto.categoria)); if (categoria !== "todos" && producto.categoria !== categoria) return -1; let puntos = 0; if (codigo.split(" ").includes(q)) puntos += 1500; if (nombre === q) puntos += 1200; if (nombre.startsWith(q)) puntos += 800; if (codigo.includes(q)) puntos += 700; if (nombre.includes(q)) puntos += 550; if (descripcion.includes(q)) puntos += 250; if (cat.includes(q)) puntos += 220; terminos.forEach(t => { if (t !== q && (nombre.includes(t) || descripcion.includes(t) || cat.includes(t))) puntos += 100; nombre.split(" ").forEach(palabra => { if (t.length >= 4 && palabra.length >= 4 && distanciaLevenshtein(t, palabra) <= 1) puntos += 60 }) }); return puntos }
function resultadosPredictivos(consulta, categoria) { const q = normalizarBusqueda(consulta); if (q.length < 2) return []; return inventario().map(p => ({ p, puntos: puntuarProductoBusqueda(p, q, categoria) })).filter(x => x.puntos > 0).sort((a, b) => b.puntos - a.puntos || a.p.nombre.localeCompare(b.p.nombre)).slice(0, 7).map(x => x.p) }
function resaltarCoincidencia(texto, consulta) { const original = String(texto), q = normalizarBusqueda(consulta); if (q.length < 2) return escapar(original); const indice = normalizarBusqueda(original).indexOf(q); if (indice < 0) return escapar(original); return escapar(original.slice(0, indice)) + "<mark>" + escapar(original.slice(indice, indice + q.length)) + "</mark>" + escapar(original.slice(indice + q.length)) }
function buscadorGlobal() { const f = q("#buscadorGlobal"); if (!f || f.dataset.predictivo) return; f.dataset.predictivo = "1"; const input = f.elements.buscar; if (!input) return; if (!f.querySelector("select")) { const selector = document.createElement("select"); selector.name = "categoria"; selector.setAttribute("aria-label", "Categoría para buscar"); selector.innerHTML = '<option value="todos">Todas las categorías</option><option value="repuestos-refrigeradora">Refrigeradoras</option><option value="repuestos-estufa">Estufas</option><option value="repuestos-lavadora">Lavadoras</option><option value="repuestos-secadora">Secadoras</option><option value="ferreteria">Ferretería</option><option value="equipos">Equipos</option>'; f.prepend(selector) } const selector = f.elements.categoria, limpiar = document.createElement("button"), panel = document.createElement("section"); limpiar.type = "button"; limpiar.className = "limpiar-busqueda"; limpiar.setAttribute("aria-label", "Limpiar búsqueda"); limpiar.innerHTML = "×"; panel.id = "sugerenciasBusqueda"; panel.className = "sugerencias-busqueda"; panel.hidden = true; panel.setAttribute("role", "listbox"); panel.setAttribute("aria-label", "Sugerencias de productos"); input.setAttribute("role", "combobox"); input.setAttribute("aria-autocomplete", "list"); input.setAttribute("aria-controls", panel.id); input.setAttribute("aria-expanded", "false"); f.append(limpiar, panel); limpiar.hidden = true; let indiceActivo = -1, temporizador; const cerrar = () => { panel.hidden = true; input.setAttribute("aria-expanded", "false"); indiceActivo = -1 }; const irCatalogo = termino => { const params = new URLSearchParams({ buscar: termino }); if (selector.value !== "todos") params.set("categoria", selector.value); const recientes = leer(CLAVE_BUSQUEDAS, []).filter(x => x !== termino); guardar(CLAVE_BUSQUEDAS, [termino, ...recientes].slice(0, 6)); location.href = "productos.html?" + params.toString() }; const abrirProducto = producto => irCatalogo(producto.id); const seleccionar = n => { const opciones = [...panel.querySelectorAll("[role=option]")]; if (!opciones.length) return; indiceActivo = (n + opciones.length) % opciones.length; opciones.forEach((o, i) => o.classList.toggle("activo", i === indiceActivo)); opciones[indiceActivo].scrollIntoView({ block: "nearest" }) }; const pintarVacio = () => { const recientes = leer(CLAVE_BUSQUEDAS, []).filter(Boolean); const categorias = Object.entries({ "repuestos-refrigeradora": "Refrigeradoras", "repuestos-estufa": "Estufas", "repuestos-lavadora": "Lavadoras", "repuestos-secadora": "Secadoras", ferreteria: "Ferretería", equipos: "Equipos y línea blanca" }); panel.innerHTML = '<div class="sugerencias-cabecera"><strong>Explora el inventario</strong>' + (recientes.length ? '<button type="button" data-limpiar-historial>Limpiar historial</button>' : '') + '</div>' + (recientes.length ? '<div class="busquedas-recientes"><small>Recientes</small>' + recientes.map(t => '<button type="button" data-reciente="' + escapar(t) + '">' + iconoUI("search") + escapar(t) + '</button>').join("") + '</div>' : '') + '<div class="categorias-sugeridas"><small>Categorías</small>' + categorias.map(([id, nombre]) => '<button type="button" data-cat="' + id + '">' + escapar(nombre) + '</button>').join("") + '</div>'; panel.querySelectorAll("[data-reciente]").forEach(b => b.onclick = () => irCatalogo(b.dataset.reciente)); panel.querySelectorAll("[data-cat]").forEach(b => { b.onclick = () => { selector.value = b.dataset.cat; input.focus(); pintar() } }); panel.querySelector("[data-limpiar-historial]")?.addEventListener("click", () => { localStorage.removeItem(CLAVE_BUSQUEDAS); pintarVacio() }) }; const pintar = () => { const consulta = input.value.trim(); limpiar.hidden = !consulta; panel.hidden = false; input.setAttribute("aria-expanded", "true"); if (consulta.length < 2) { pintarVacio(); return } const resultados = resultadosPredictivos(consulta, selector.value); if (!resultados.length) { panel.innerHTML = '<div class="sin-sugerencias"><strong>Sin coincidencias exactas</strong><span>Prueba con nombre, código o una palabra relacionada.</span><button type="button" data-ver-todo>Ver catálogo completo</button></div>'; panel.querySelector("[data-ver-todo]").onclick = () => irCatalogo(consulta); return } panel.innerHTML = '<div class="sugerencias-cabecera"><strong>Productos sugeridos</strong><span>' + resultados.length + " resultado" + (resultados.length === 1 ? "" : "s") + '</span></div><div class="lista-sugerencias"></div><button type="button" class="ver-todo-sugerencias">Ver todos los resultados</button>'; const lista = panel.querySelector(".lista-sugerencias"); resultados.forEach((p, i) => { const item = document.createElement("button"); item.type = "button"; item.className = "sugerencia-producto"; item.setAttribute("role", "option"); item.setAttribute("aria-selected", "false"); item.innerHTML = '<img src="' + escapar(p.imagen) + '" alt=""><span><strong>' + resaltarCoincidencia(p.nombre, consulta) + '</strong><small>Código: ' + escapar(p.codParte || p.id) + ' · ' + escapar(categoriaBusqueda(p.categoria)) + '</small><em>' + dinero(p.precioItbms) + '</em></span><b class="estado-stock ' + (p.stock > 0 ? "disponible" : "agotado") + '">' + (p.stock > 0 ? p.stock + " disponible" : "Agotado") + '</b>'; const imagen = item.querySelector("img"); imagen.dataset.intento = "1"; imagen.onerror = () => manejarImagenAutomatica(imagen, p); item.onclick = () => abrirProducto(p); lista.append(item) }); panel.querySelector(".ver-todo-sugerencias").onclick = () => irCatalogo(consulta) }; input.addEventListener("input", () => { clearTimeout(temporizador); temporizador = setTimeout(pintar, 140) }); input.addEventListener("focus", pintar); selector.addEventListener("change", pintar); input.addEventListener("keydown", e => { if (panel.hidden) return; if (e.key === "ArrowDown") { e.preventDefault(); seleccionar(indiceActivo + 1) } else if (e.key === "ArrowUp") { e.preventDefault(); seleccionar(indiceActivo - 1) } else if (e.key === "Escape") { cerrar(); input.focus() } else if (e.key === "Enter") { e.preventDefault(); const elegido = panel.querySelectorAll("[role=option]")[indiceActivo]; if (elegido) elegido.click(); else if (input.value.trim()) irCatalogo(input.value.trim()) } }); limpiar.onclick = () => { input.value = ""; input.focus(); pintar() }; document.addEventListener("pointerdown", e => { if (!f.contains(e.target)) cerrar() }); f.onsubmit = e => { e.preventDefault(); if (input.value.trim()) irCatalogo(input.value.trim()) } }
function videos() {
  const g = q("#accordionGallery");
  if (!g || g.dataset.controlesListos) return;
  g.dataset.controlesListos = "1";
  const paneles = [...g.querySelectorAll(".video-panel")];
  let actual = 0, pausado = false, sonidoActivo = false, temporizador;
  const crearIconoSonido = activo => {
    const imagen = document.createElement("img");
    imagen.className = "icono-sonido-carrusel";
    imagen.src = rutaImagenOptimizada("imagenes/iconos/sonido-" + (activo ? "activado" : "desactivado") + ".png");
    imagen.alt = "";
    imagen.setAttribute("aria-hidden", "true");
    imagen.onerror = () => {
      const respaldo = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      respaldo.setAttribute("class", "icon-ui icono-sonido-carrusel");
      respaldo.setAttribute("viewBox", "0 0 24 24");
      respaldo.setAttribute("aria-hidden", "true");
      respaldo.innerHTML = activo ? '<path d="M4 10h4l5-4v12l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>' : '<path d="M4 10h4l5-4v12l-5-4H4zM17 9l4 4m0-4-4 4"/>';
      imagen.replaceWith(respaldo);
    };
    return imagen;
  };
  const controles = document.createElement("div");
  controles.className = "carousel-controls";
  controles.innerHTML = '<button type="button" data-carousel="prev" aria-label="Anterior">' + iconoUI("left") + '</button><div class="carousel-dots"></div><button type="button" data-carousel="next" aria-label="Siguiente">' + iconoUI("right") + '</button>';
  const controlesMedios = document.createElement("div"), pausa = document.createElement("button"), sonido = document.createElement("button");
  controlesMedios.className = "carousel-media-controls";
  pausa.type = sonido.type = "button";
  pausa.className = "carousel-pause";
  sonido.className = "carousel-sound";
  const pintarPausa = () => { pausa.innerHTML = iconoUI(pausado ? "play" : "pause"); pausa.setAttribute("aria-label", pausado ? "Reproducir carrusel" : "Pausar carrusel"); pausa.title = pausa.getAttribute("aria-label"); };
  const pintarSonido = disponible => { sonido.replaceChildren(crearIconoSonido(sonidoActivo)); sonido.disabled = !disponible; sonido.hidden = !disponible; sonido.setAttribute("aria-pressed", String(sonidoActivo && disponible)); sonido.setAttribute("aria-label", sonidoActivo ? "Silenciar" : "Activar sonido"); sonido.title = sonido.getAttribute("aria-label"); };
  const activar = n => {
    actual = (n + paneles.length) % paneles.length;
    const videoActivo = paneles[actual].querySelector("video");
    paneles.forEach((panel, indice) => {
      const video = panel.querySelector("video");
      panel.classList.toggle("activo", indice === actual);
      if (!video) return;
      if (indice === actual) {
        if (video.preload === "none") video.preload = "metadata";
        video.muted = !sonidoActivo;
        if (!pausado) {
          video.currentTime = 0;
          video.onended = () => { if (!pausado && indice === actual) activar(actual + 1); };
          video.play().catch(() => { });
        }
      } else { video.onended = null; video.muted = true; video.pause(); video.currentTime = 0 }
    });
    const siguiente = paneles[(actual + 1) % paneles.length]?.querySelector("video");
    if (siguiente?.preload === "none") siguiente.preload = "metadata";
    pintarSonido(Boolean(videoActivo));
    g.querySelectorAll(".carousel-dots button").forEach((boton, indice) => boton.classList.toggle("activo", indice === actual));
    clearTimeout(temporizador);
    if (!pausado && !videoActivo) temporizador = setTimeout(() => activar(actual + 1), 7000);
  };
  paneles.forEach((panel, indice) => {
    const video = panel.querySelector("video");
    if (video) video.muted = true;
    const punto = document.createElement("button");
    punto.type = "button";
    punto.setAttribute("aria-label", "Mostrar promoción " + (indice + 1));
    punto.onclick = () => activar(indice);
    controles.querySelector(".carousel-dots").append(punto);
    panel.onclick = evento => { if (indice !== actual) { evento.preventDefault(); activar(indice) } };
  });
  controles.querySelector('[data-carousel="prev"]').onclick = () => activar(actual - 1);
  controles.querySelector('[data-carousel="next"]').onclick = () => activar(actual + 1);
  pausa.onclick = () => { pausado = !pausado; pintarPausa(); if (pausado) { clearTimeout(temporizador); paneles[actual].querySelector("video")?.pause() } else activar(actual) };
  sonido.onclick = () => {
    const video = paneles[actual].querySelector("video");
    if (!video) return;
    sonidoActivo = !sonidoActivo;
    video.muted = !sonidoActivo;
    if (!pausado) video.play().catch(() => { });
    pintarSonido(true);
  };
  pintarPausa();
  controlesMedios.append(pausa, sonido);
  g.append(controles, controlesMedios);
  activar(0);
}
function compraLegacy() {
  const f = q("#formularioCompra");
  if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const c = carrito();
    if (!c.length) return toast("Agrega productos antes de confirmar");
    const total = c.reduce((s, p) => s + p.precioItbms * p.cantidad, 0), m = q("#mensajeCompra");
    if (m) m.innerHTML = '<section class="factura-contenedor"><h2>Pedido registrado</h2><p>Gracias. Coordinaremos contigo por los datos suministrados.</p><p><strong>Total: ' + dinero(total) + '</strong></p></section>';
    guardarCarrito([]);
    contador();
    f.reset()
  }
}
document.addEventListener("DOMContentLoaded", () => {
  inventario();
  contador();
  toast("");
  q("#toastNotificacion")?.classList.remove("toast-visible");
  buscadorGlobal();
  configurarCatalogo();
  destacados();
  mostrarCarrito();
  compra();
  videos();
});

/* Cumplimiento semestral: ofertas y pago Yappy son simulaciones locales, sin inventario ni pagos reales. */
const CLAVE_OFERTAS = "ofertasMarinDemo", CLAVE_TRANSACCIONES_DEMO = "transaccionesDemoMarin";
const OFERTAS_DEMO_INICIALES = { MST0146: { activo: true, porcentaje: 10 }, AF0001: { activo: true, porcentaje: 10 }, AF0128: { activo: true, porcentaje: 5 }, MSW0015: { activo: true, porcentaje: 10 } };
function ofertasDemo() { const valor = leer(CLAVE_OFERTAS, null); return valor && typeof valor === "object" ? valor : OFERTAS_DEMO_INICIALES }
function ofertaDe(id) { const oferta = ofertasDemo()[id]; return typeof oferta === "number" ? { activo: true, porcentaje: oferta } : (oferta || { activo: false, porcentaje: 0 }) }
function ofertaActiva(p, fecha = new Date()) { const oferta = ofertaDe(p.id); if (!oferta.activo) return false; const inicio = oferta.inicio ? new Date(oferta.inicio + "T00:00:00") : null, vence = oferta.vence ? new Date(oferta.vence + "T23:59:59") : null; return (!inicio || fecha >= inicio) && (!vence || fecha <= vence) }
function descuentoOferta(p) { return ofertaActiva(p) ? Math.max(0, Math.min(30, Number(ofertaDe(p.id).porcentaje || 0))) : 0 }
function redondearDinero(valor) { return Math.round((Number(valor) + Number.EPSILON) * 100) / 100 }
function precioOferta(p) { return redondearDinero(p.precioItbms * (1 - descuentoOferta(p) / 100)) }
function precioEfectivo(p) { return precioOferta(p) }
function limiteOfertaRol() { return esRol("admin", "gerente") ? 30 : (esRol("vendedor") ? 10 : 0) }
function guardarOfertaDesdeFormulario(id, formulario) { if (!formulario.elements.ofertaActiva || !limiteOfertaRol()) return; const porcentaje = Math.min(limiteOfertaRol(), Math.max(0, Number(formulario.elements.ofertaPorcentaje.value || 0))), actuales = { ...ofertasDemo() }; actuales[id] = { activo: Boolean(formulario.elements.ofertaActiva.checked) && porcentaje > 0, porcentaje, inicio: formulario.elements.ofertaInicio.value || "", vence: formulario.elements.ofertaVence.value || "" }; guardar(CLAVE_OFERTAS, actuales) }
const tarjetaBaseSemestral = tarjeta;
tarjeta = function (p) {
  const descuento = descuentoOferta(p), tarjetaOferta = tarjetaBaseSemestral(p);
  if (!descuento) return tarjetaOferta;
  tarjetaOferta.classList.add("producto-oferta");
  const precio = tarjetaOferta.querySelector(".precio-producto");
  precio.innerHTML = '<s>' + dinero(p.precioItbms) + '</s> <b>' + dinero(precioOferta(p)) + '</b><em>-' + descuento + '%</em>';
  return tarjetaOferta
};
function renderizarOfertas() {
  const caja = q("#productosOfertas");
  if (!caja) return;
  caja.replaceChildren(...inventario().filter(ofertaActiva).map(tarjeta));
}
function registrarTransaccionDemo(id) { const usadas = leer(CLAVE_TRANSACCIONES_DEMO, []); if (usadas.includes(id)) return false; guardar(CLAVE_TRANSACCIONES_DEMO, [...usadas, id]); return true }
function cerrarModalYappy() { const modalYappy = q("#modalYappyDemo"); if (modalYappy) modalYappy.remove(); clearInterval(globalThis.temporizadorYappyDemo) }
function aprobarYappyDemo(form, datos, solicitud) {
  if (!registrarTransaccionDemo(solicitud.id)) return toast("Esta solicitud de demostración ya fue procesada.");
  cerrarModalYappy();
  finalizarCompraDemo(form, datos, solicitud.id, "DEMO APPROVED");
}
function abrirYappyDemo(form, datos) {
  const venta = resumenVenta(carrito()), id = numeroUnico("YAP-DEMO"), modalYappy = document.createElement("section");
  modalYappy.id = "modalYappyDemo"; modalYappy.className = "modal-yappy-demo";
  modalYappy.innerHTML = '<div class="yappy-panel" role="dialog" aria-modal="true" aria-labelledby="tituloYappy"><img src="imagenes/pagos/yappy.webp" alt="Yappy"><p class="eyebrow">MODO DEMOSTRACIÓN · SIN PAGO REAL</p><h2 id="tituloYappy">Completa el pago en Yappy</h2><p>Solicitud <strong>' + id + '</strong></p><p class="yappy-monto">' + dinero(venta.total) + '</p><label>Celular de prueba<input id="celularYappyDemo" inputmode="numeric" placeholder="6000-0000" required></label><div class="yappy-timer" id="contadorYappyDemo">00:05</div><p id="estadoYappyDemo">Preparando solicitud simulada…</p><div class="acciones-yappy"><button type="button" id="aprobarYappyDemo">Aprobar pago de prueba</button><button type="button" id="rechazarYappyDemo" class="boton-secundario">Rechazar</button><button type="button" id="cancelarYappyDemo" class="boton-danger">Cancelar pago</button></div></div>';
  document.body.append(modalYappy); let segundos = 5;
  const estado = q("#estadoYappyDemo"), contadorYappy = q("#contadorYappyDemo");
  const actualizar = () => { contadorYappy.textContent = "00:0" + segundos; estado.textContent = segundos ? "Procesando pago de prueba…" : "Pago de prueba aprobado." };
  actualizar(); globalThis.temporizadorYappyDemo = setInterval(() => { segundos--; actualizar(); if (segundos <= 0) aprobarYappyDemo(form, datos, { id }) }, 1000);
  q("#aprobarYappyDemo").onclick = () => { if (!q("#celularYappyDemo").value.trim()) return toast("Ingresa un celular de prueba."); aprobarYappyDemo(form, datos, { id }) };
  q("#rechazarYappyDemo").onclick = q("#cancelarYappyDemo").onclick = () => { cerrarModalYappy(); toast("Pago de prueba cancelado; el carrito se conserva.") }
}
function finalizarCompraDemo(form, datos, transaccionId, estado) {
  const items = carrito(); if (!items.length) return toast("El carrito está vacío");
  const venta = resumenVenta(items), subtotalNeto = venta.baseImponible, ahora = new Date(), recibo = { numeroRecibo: numeroUnico("FAC-DEMO"), transaccionId, estado, fecha: new Intl.DateTimeFormat("es-PA", { dateStyle: "full", timeStyle: "medium" }).format(ahora), fechaISO: ahora.toISOString(), demostracion: true, cliente: { nombre: String(datos.get("nombre")), cedula: String(datos.get("cedula")), correo: String(datos.get("correo")), telefono: String(datos.get("telefono")), direccion: String(datos.get("direccion") || "Retiro en establecimiento"), entrega: String(datos.get("entrega")), metodo: String(datos.get("metodo")), referencia: String(datos.get("referencia") || transaccionId) }, vendedor: "Atención general", items: items.map(p => ({ codigo: p.codParte || p.id, nombre: p.nombre, cantidad: p.cantidad, precio: precioOferta(p), subtotal: precioOferta(p) * p.cantidad })), subtotalNeto, itbms: venta.itbms, descuentoPorcentaje: venta.porcentaje, descuentoMonto: venta.monto, total: venta.total };
  guardar(CLAVE_RECIBOS, [...leer(CLAVE_RECIBOS, []), recibo]); guardarCarrito([]); localStorage.removeItem(CLAVE_DESCUENTO); contador(); form.hidden = true; mostrarRecibo(recibo); ajustarEstadoRecibo(recibo); celebrarFacturacion(); reproducirSonidoAccion(); toast("¡Pago de prueba aprobado! Factura de demostración generada.")
}
function configurarCamposPago(form) { const metodo = form.elements.metodo, referencia = form.elements.referencia, campo = q("#campoReferencia"), entrega = form.elements.entrega, direccion = form.elements.direccion; if (!metodo) return; const actualizar = () => { const requiereReferencia = ["Transferencia Bancaria"].includes(metodo.value); if (campo) campo.hidden = !requiereReferencia; if (referencia) { referencia.disabled = !requiereReferencia; referencia.required = requiereReferencia } if (direccion && entrega) direccion.required = entrega.value === "Envío a domicilio" }; metodo.onchange = actualizar; entrega?.addEventListener("change", actualizar); actualizar() }
function compra() { const form = q("#formularioCompra"); if (!form) return; configurarCamposPago(form); form.onsubmit = e => { e.preventDefault(); if (!form.reportValidity()) return; const datos = new FormData(form), metodo = String(datos.get("metodo")); if (!carrito().length) return toast("El carrito está vacío"); if (metodo === "Yappy") return abrirYappyDemo(form, datos); if (metodo === "Tarjeta de Crédito / Débito o PayPal") return renderizarPayPal(form, datos); finalizarCompraDemo(form, datos, metodo === "Pago Contra Entrega" ? numeroUnico("COD-DEMO") : "REF-" + String(datos.get("referencia") || numeroUnico("DEMO")), metodo === "Pago Contra Entrega" ? "PEDIDO DEMO · PAGO CONTRA ENTREGA" : "DEMO APPROVED") } }
document.addEventListener("DOMContentLoaded", renderizarOfertas);


/* Autenticación local y control de acceso por roles (demo académica). */
const CLAVE_USUARIOS = "usuariosMarin", CLAVE_SESION = "sesionMarin", CLAVE_DESCUENTO = "descuentoVendedorMarin";

const CUENTAS_DEMO = [
  { nombre: "Administrador", email: "admin@marin.com", password: "admin123", rol: "admin" },
  { nombre: "Gerente", email: "gerente@marin.com", password: "gerente123", rol: "gerente" },
  { nombre: "Vendedor", email: "vendedor@marin.com", password: "vendedor123", rol: "vendedor" },
  { nombre: "Cliente demo", email: "cliente@marin.com", password: "cliente123", rol: "usuario" }
];

function usuarios() {
  let datos = leer(CLAVE_USUARIOS, null);
  if (!Array.isArray(datos)) {
    datos = CUENTAS_DEMO.map(usuario => ({ ...usuario }));
    guardar(CLAVE_USUARIOS, datos)
  } return datos
}
function sesion() {
  const datos = leer(CLAVE_SESION, null);
  if (!datos || !datos.email) return null;
  const usuario = usuarios().find(item => item.email === datos.email);
  return usuario ? { nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } : null
}
function rolEtiqueta(rol) { return ({ admin: "Admin", gerente: "Gerente", vendedor: "Vendedor", usuario: "Cliente" })[rol] || "Cliente" }
function esRol() { return [...arguments].includes(sesion()?.rol) }
function clavePersonal(base) {
  const usuario = sesion();
  return usuario ? base + ":" + usuario.email : base
}
function pedirAcceso() {
  abrirAuth();
  toast("Inicia sesión o regístrate para continuar");
  return false
}
function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  localStorage.removeItem(CLAVE_DESCUENTO);
  actualizarInterfaz();
  renderizarCatalogo();
  destacados();
  mostrarCarrito();
  toast("Sesión cerrada")
}
function actualizarInterfaz() {
  const usuario = sesion(), boton = q("#btnPerfilUsuario"), acciones = q(".header-actions");
  if (!boton || !acciones) return;
  let cuenta = boton.closest(".account-control");
  if (!cuenta) { cuenta = document.createElement("div"); cuenta.className = "account-control"; boton.before(cuenta); cuenta.append(boton) }
  cerrarMenuUsuario();
  if (!usuario) {
    boton.innerHTML = iconoUI("user") + "<span>Iniciar sesión</span>";
    boton.removeAttribute("aria-expanded");
    boton.onclick = abrirAuth;
    cuenta.onmouseenter = cuenta.onmouseleave = cuenta.onkeydown = null;
  } else {
    boton.innerHTML = iconoUI("user") + "<span>" + escapar(usuario.nombre) + "</span><b class=\"rol-insignia\">" + rolEtiqueta(usuario.rol) + "</b><span class=\"cuenta-flecha\" aria-hidden=\"true\">⌄</span>";
    boton.setAttribute("aria-haspopup", "menu");
    boton.setAttribute("aria-expanded", "false");
    boton.onclick = () => menuUsuario(usuario, cuenta);
    cuenta.onmouseenter = () => { if (matchMedia("(hover: hover)").matches) menuUsuario(usuario, cuenta, true) };
    cuenta.onmouseleave = () => { if (matchMedia("(hover: hover)").matches) setTimeout(() => { if (!cuenta.matches(":hover")) cerrarMenuUsuario() }, 120) };
    cuenta.onkeydown = evento => { if (evento.key === "ArrowDown") { evento.preventDefault(); menuUsuario(usuario, cuenta, true)?.querySelector("button")?.focus() } };
  }
  document.querySelectorAll('.header-actions a[href*="favoritos"]').forEach(a => a.onclick = evento => { evento.preventDefault(); perfil("favoritos") });
  document.querySelectorAll(".admin-link").forEach(enlace => enlace.style.display = esRol("admin", "gerente") ? "inline-block" : "none");
  aplicarInterfazComercial();
  normalizarIconosUI();
}
function cerrarMenuUsuario() {
  const menu = q("#menuUsuarioMarin"), boton = q("#btnPerfilUsuario");
  if (!menu) return;
  document.removeEventListener("pointerdown", menu.__fuera);
  document.removeEventListener("keydown", menu.__teclado);
  menu.remove();
  boton?.setAttribute("aria-expanded", "false");
}
function menuUsuario(usuario, cuenta, forzarAbrir = false) {
  const previo = q("#menuUsuarioMarin");
  if (previo) { if (forzarAbrir) return previo; cerrarMenuUsuario(); return null }
  const menu = document.createElement("div");
  menu.id = "menuUsuarioMarin";
  menu.className = "menu-usuario";
  menu.setAttribute("role", "menu");
  menu.innerHTML = '<div class="menu-cuenta"><span class="avatar-cuenta">' + iconoUI("user") + '</span><span><strong>' + escapar(usuario.nombre) + '</strong><small>' + rolEtiqueta(usuario.rol) + '</small></span></div>';
  const grupo = clase => { const bloque = document.createElement("div"); bloque.className = "menu-grupo " + (clase || ""); menu.append(bloque); return bloque };
  const crear = (bloque, icono, texto, accion, peligro = false) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem"); b.className = peligro ? "menu-salir" : ""; b.innerHTML = iconoAccion(icono) + "<span>" + texto + "</span>"; b.onclick = () => { cerrarMenuUsuario(); accion() }; bloque.append(b) };
  const personal = grupo();
  if (usuario.rol === "usuario") { crear(personal, "heart", "Mis favoritos", () => perfil("favoritos")); crear(personal, "bookmark", "Lista de deseos", () => perfil("deseos")) }
  if (usuario.rol === "vendedor") crear(personal, "cart", "Modo venta", () => location.href = "carrito.html");
  if (["gerente", "admin"].includes(usuario.rol)) { const administrativo = grupo("menu-administrativo"); crear(administrativo, "box", "Panel de inventario", abrirInventario); if (usuario.rol === "admin") crear(administrativo, "users", "Gestión de usuarios", abrirGestionUsuarios) }
  const salida = grupo("menu-salida"); crear(salida, "logout", "Cerrar sesión", cerrarSesion, true);
  cuenta.append(menu);
  q("#btnPerfilUsuario")?.setAttribute("aria-expanded", "true");
  menu.__fuera = evento => { if (!cuenta.contains(evento.target)) cerrarMenuUsuario() };
  menu.__teclado = evento => { if (evento.key === "Escape") { cerrarMenuUsuario(); q("#btnPerfilUsuario")?.focus() } };
  document.addEventListener("pointerdown", menu.__fuera);
  document.addEventListener("keydown", menu.__teclado);
  return menu;
}
function abrirAuth() {
  const contenido = document.createElement("div");
  contenido.className = "auth-contenido";
  contenido.innerHTML = '<div class="auth-tabs"><button type="button" data-tab="login">Iniciar sesión</button><button type="button" data-tab="registro">Registrarse</button></div><section id="panelLogin"><form id="formLogin"><label>Correo<input name="email" type="email" required></label><label>Contraseña<input name="password" type="password" required></label><button>Ingresar</button></form><aside class="accesos-demo"><strong>Accesos rápidos para sustentación</strong><small>Admin, Gerente, Vendedor y Cliente</small><div id="botonesDemo"></div></aside></section><section id="panelRegistro" hidden><form id="formRegistro"><label>Nombre<input name="nombre" required maxlength="60"></label><label>Correo<input name="email" type="email" required></label><label>Contraseña<input name="password" type="password" minlength="6" required></label><button>Crear cuenta</button></form></section>';
  modal("Mi cuenta", contenido);
  const login = q("#panelLogin"), registro = q("#panelRegistro");
  contenido.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
    const crear = b.dataset.tab === "registro";
    login.hidden = crear;
    registro.hidden = !crear
  });
  CUENTAS_DEMO.forEach(demo => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = rolEtiqueta(demo.rol) + " · " + demo.email;
    b.onclick = () => {
      contenido.querySelector("#formLogin [name=email]").value = demo.email;
      contenido.querySelector("#formLogin [name=password]").value = demo.password
    };
    q("#botonesDemo").append(b)
  });
  q("#formLogin").onsubmit = evento => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget), usuario = usuarios().find(item => item.email === String(datos.get("email")).toLowerCase().trim() && item.password === datos.get("password"));
    if (!usuario) return toast("Correo o contraseña incorrectos");
    guardar(CLAVE_SESION, { email: usuario.email });
    cerrarModal();
    actualizarInterfaz();
    renderizarCatalogo();
    destacados();
    mostrarCarrito();
    toast("Bienvenido, " + usuario.nombre)
  };
  q("#formRegistro").onsubmit = evento => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget), email = String(datos.get("email")).toLowerCase().trim(), nombre = String(datos.get("nombre")).trim();
    if (usuarios().some(item => item.email === email)) return toast("Ese correo ya está registrado");
    const todos = usuarios();
    todos.push({ nombre, email, password: String(datos.get("password")), rol: "usuario" });
    guardar(CLAVE_USUARIOS, todos);
    guardar(CLAVE_SESION, { email });
    triggerClickSpark(evento.currentTarget.querySelector("button"), { color: "#3159B8" });
    cerrarModal();
    actualizarInterfaz();
    toast("Cuenta creada correctamente")
  }
}
function lista(clave) {
  const v = leer(clavePersonal(clave), []);
  return Array.isArray(v) ? v : []
}
function alternar(clave, id) {
  if (!sesion()) return pedirAcceso();
  const claveFinal = clavePersonal(clave), v = lista(clave), i = v.indexOf(id);
  if (i < 0) v.push(id);
  else v.splice(i, 1);
  guardar(claveFinal, v);
  renderizarCatalogo();
  destacados();
  return i < 0
}
function calificar(id, n, origen) {
  if (!sesion()) return pedirAcceso();
  const v = leer(CLAVE_RATINGS, {});
  v[id] = [...(v[id] || []), n];
  guardar(CLAVE_RATINGS, v);
  triggerClickSpark(origen, { color: "#F5A524" });
  renderizarCatalogo();
  destacados();
  toast("Gracias por tu calificación")
}
function resenas(id, origen) {
  const productoActual = producto(id), usuario = sesion(), datos = leer(CLAVE_COMENTARIOS, {}), comentarios = Array.isArray(datos[id]) ? datos[id] : [], contenido = document.createElement("div"), listaComentarios = document.createElement("div");
  listaComentarios.className = "lista-comentarios";
  if (!comentarios.length) listaComentarios.innerHTML = "<p>Aún no hay reseñas.</p>";
  comentarios.forEach(comentario => {
    const articulo = document.createElement("article");
    articulo.innerHTML = "<strong></strong><small></small><p></p>";
    articulo.querySelector("strong").textContent = comentario.nombre;
    articulo.querySelector("small").textContent = comentario.fecha;
    articulo.querySelector("p").textContent = comentario.texto;
    listaComentarios.append(articulo)
  });
  const titulo = document.createElement("p");
  titulo.textContent = productoActual.nombre;
  contenido.append(titulo, listaComentarios);
  if (usuario) {
    const form = document.createElement("form");
    form.className = "form-resena";
    form.innerHTML = '<label>Tu comentario<textarea name="texto" required maxlength="500"></textarea></label><button>Publicar comentario</button>';
    form.onsubmit = evento => {
      evento.preventDefault();
      const todos = leer(CLAVE_COMENTARIOS, {}), texto = new FormData(form).get("texto").trim();
      todos[id] = [...(todos[id] || []), { nombre: usuario.nombre, texto, fecha: new Intl.DateTimeFormat("es-PA", { dateStyle: "medium" }).format(new Date()) }];
      guardar(CLAVE_COMENTARIOS, todos);
      resenas(id);
      toast("Comentario publicado");
      triggerClickSpark(form.querySelector("button"), { color: "#F5A524" });
      reproducirSonidoAccion()
    };
    contenido.append(form)
  } else {
    const b = document.createElement("button");
    b.textContent = "Iniciar sesión para comentar";
    b.onclick = abrirAuth;
    contenido.append(b)
  } modal("Comentarios y reseñas", contenido); triggerClickSpark(origen, { color: "#3159B8", count: 4, size: 8, radius: 18 })
}
function perfil(pestanaInicial = "favoritos") {
  if (!sesion()) return abrirAuth();
  const contenido = document.createElement("div");
  contenido.className = "guardados-modal";
  const pestañas = { favoritos: { titulo: "Favoritos", clave: CLAVE_FAVORITOS, icono: "heart", vacio: "Aún no tienes favoritos", descripcion: "Guarda los repuestos que quieres consultar más tarde." }, deseos: { titulo: "Lista de deseos", clave: CLAVE_DESEOS, icono: "bookmark", vacio: "Tu lista de deseos está vacía", descripcion: "Añade productos para preparar tu próxima compra." } };
  let activa = pestañas[pestanaInicial] ? pestanaInicial : "favoritos";
  const pintar = () => {
    const actual = pestañas[activa];
    const botones = Object.entries(pestañas).map(([id, datos]) => '<button type="button" class="tab-guardado' + (id === activa ? ' activo' : '') + '" data-tab-guardado="' + id + '" aria-selected="' + (id === activa) + '">' + iconoUI(datos.icono) + '<span>' + datos.titulo + '</span><b>' + lista(datos.clave).length + '</b></button>').join("");
    const productos = lista(actual.clave).map(producto).filter(Boolean);
    const tarjetas = productos.map(p => '<article class="guardado-card"><img src="' + escapar(p.imagen) + '" alt="' + escapar(p.nombre) + '"><div><small>Código: ' + escapar(p.codParte === p.codigoBarras ? p.codParte : p.codParte + ' · ' + p.codigoBarras) + '</small><h3>' + escapar(p.nombre) + '</h3><strong>' + dinero(precioEfectivo(p)) + '</strong><span class="estado-stock ' + (p.stock ? 'disponible' : 'agotado') + '">' + (p.stock ? 'Disponible' : 'Agotado') + '</span></div><button type="button" class="quitar-guardado" data-quitar="' + escapar(p.id) + '" aria-label="Quitar ' + escapar(p.nombre) + '">×</button></article>').join("");
    contenido.innerHTML = '<p class="guardados-intro">Organiza los productos que te interesan y recupéralos cuando los necesites.</p><div class="tabs-guardados" role="tablist">' + botones + '</div><section class="panel-guardados">' + (tarjetas || '<div class="estado-vacio">' + iconoUI(actual.icono) + '<h3>' + actual.vacio + '</h3><p>' + actual.descripcion + '</p><a class="boton" href="productos.html">Explorar catálogo</a></div>') + '</section>';
    normalizarBotonesCerrar(contenido);
    contenido.querySelectorAll("[data-tab-guardado]").forEach(b => b.onclick = () => { activa = b.dataset.tabGuardado; pintar() });
    contenido.querySelectorAll("[data-quitar]").forEach(b => b.onclick = () => { const ids = lista(actual.clave).filter(id => id !== b.dataset.quitar); guardar(clavePersonal(actual.clave), ids); renderizarCatalogo(); destacados(); pintar() });
    contenido.querySelectorAll(".guardado-card img").forEach((img, indice) => { const p = productos[indice]; img.onerror = () => manejarImagenAutomatica(img, p); img.classList.add("quick-view-disparador"); img.tabIndex = 0; img.setAttribute("role", "button"); img.setAttribute("aria-label", "Ver información de " + p.nombre); const abrir = evento => { if (evento.type === "keydown" && !["Enter", " "].includes(evento.key)) return; evento.preventDefault(); abrirQuickView(p.id, img); }; img.onclick = abrir; img.onkeydown = abrir; });
  };
  pintar();
  modal("Mis productos guardados", contenido);
}
function descuento() {
  const valor = Math.min(10, Math.max(0, Number(localStorage.getItem(CLAVE_DESCUENTO) || 0)));
  return esRol("vendedor", "admin") ? valor : 0
}
function resumenVenta(items) {
  const subtotal = redondearDinero(items.reduce((s, p) => s + precioEfectivo(p) * p.cantidad, 0)), porcentaje = descuento(), monto = redondearDinero(subtotal * porcentaje / 100), total = redondearDinero(subtotal - monto), baseImponible = redondearDinero(total / 1.07), itbms = redondearDinero(total - baseImponible);
  return { subtotal, porcentaje, monto, total, baseImponible, itbms }
}
function mostrarCarrito() {
  const box = q("#carritoContenido");
  const items = carrito();
  actualizarEstadoCheckout(items);
  renderizarDrawerCarrito(items);
  if (!box) return;
  box.replaceChildren();
  if (!items.length) box.innerHTML = '<section class="carrito-vacio"><span aria-hidden="true">🛒</span><div><strong>Tu carrito está vacío</strong><p>Añade repuestos, herramientas o equipos para ver el resumen de tu compra.</p><a href="productos.html" class="boton">Continuar comprando</a></div></section>';
  items.forEach(p => {
    const articulo = document.createElement("article");
    articulo.className = "item-carrito";
    articulo.innerHTML = '<img class="img-carrito" src="' + p.imagen + '" alt=""><div><h3></h3><p>Precio unitario: ' + dinero(precioEfectivo(p)) + (descuentoOferta(p) ? ' <small>Oferta ' + descuentoOferta(p) + '%</small>' : '') + '</p><p>Subtotal: <strong>' + dinero(redondearDinero(precioEfectivo(p) * p.cantidad)) + '</strong></p></div><div class="cantidad"><button type="button">−</button><span>' + p.cantidad + '</span><button type="button">+</button></div><button type="button" class="eliminar">Eliminar</button>';
    articulo.querySelector("h3").textContent = p.nombre;
    const imagenCarrito = articulo.querySelector("img");
    imagenCarrito.dataset.intento = "1";
    imagenCarrito.onerror = () => manejarImagenAutomatica(imagenCarrito, p);
    articulo.querySelectorAll(".cantidad button")[0].onclick = () => cambiarCantidad(p.id, -1);
    articulo.querySelectorAll(".cantidad button")[1].onclick = () => cambiarCantidad(p.id, 1);
    articulo.querySelector(".eliminar").onclick = () => eliminarProducto(p.id);
    box.append(articulo)
  });
  q("#descuentoVendedor")?.remove();
  const resumen = q(".resumen"), datos = resumenVenta(items);
  if (resumen && items.length && esRol("vendedor", "admin")) {
    const bloque = document.createElement("section");
    bloque.id = "descuentoVendedor";
    bloque.className = "descuento-vendedor";
    bloque.innerHTML = '<strong>Descuento autorizado de Vendedor</strong><label>Aplicar <select><option value="0">Sin descuento (0%)</option><option value="5">Descuento 5%</option><option value="10">Descuento máximo 10%</option></select></label><small>Máximo autorizado: 10%.</small>';
    const select = bloque.querySelector("select");
    select.value = String(datos.porcentaje);
    select.onchange = () => {
      const valor = Math.min(10, Math.max(0, Number(select.value)));
      localStorage.setItem(CLAVE_DESCUENTO, String(valor));
      mostrarCarrito()
    };
    resumen.before(bloque)
  } if (resumen) {
    const itbms = datos.itbms;
    const h = resumen.querySelector("h2");
    if (h) h.innerHTML = "Subtotal: " + dinero(datos.subtotal) + "<br><small>ITBMS incluido: " + dinero(itbms) + "</small><br><small>Descuento: -" + dinero(datos.monto) + " (" + datos.porcentaje + "%)</small><br>Total final: B/. <span id=\"totalCarrito\">" + datos.total.toFixed(2) + "</span>";
    const continuar = resumen.querySelector("#continuarCompra");
    if (continuar) {
      continuar.disabled = !items.length;
      continuar.hidden = !items.length;
    } const vaciar = resumen.querySelector("#vaciarCarrito"); if (vaciar) { vaciar.hidden = !items.length; vaciar.disabled = !items.length; configurarHoldButton(vaciar, vaciarCarrito, "Vaciar carrito") }
  }
}
let activadorDrawerCarrito = null, desplazamientoDrawerCarrito = 0;
function drawerCarrito() { return q("#drawerCarritoMarin") }
function cerrarDrawerCarrito() {
  const drawer = drawerCarrito();
  if (!drawer || drawer.hidden) return;
  drawer.classList.remove("drawer-carrito-abierto");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-carrito-bloqueado");
  const y = desplazamientoDrawerCarrito;
  document.body.style.removeProperty("top");
  document.body.style.removeProperty("position");
  document.body.style.removeProperty("width");
  const ocultar = () => { if (!drawer.classList.contains("drawer-carrito-abierto")) drawer.hidden = true };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) ocultar();
  else drawer.addEventListener("transitionend", ocultar, { once: true });
  window.scrollTo(0, y);
  activadorDrawerCarrito?.focus?.();
}
function abrirDrawerCarrito(origen) {
  const drawer = drawerCarrito();
  if (!drawer) return;
  activadorDrawerCarrito = origen || document.activeElement;
  desplazamientoDrawerCarrito = window.scrollY;
  drawer.hidden = false;
  document.body.classList.add("drawer-carrito-bloqueado");
  document.body.style.top = "-" + desplazamientoDrawerCarrito + "px";
  document.body.style.position = "fixed";
  document.body.style.width = "100%";
  requestAnimationFrame(() => drawer.classList.add("drawer-carrito-abierto"));
  drawer.setAttribute("aria-hidden", "false");
  drawer.querySelector("[data-drawer-cerrar]")?.focus();
}
function renderizarDrawerCarrito(items = carrito()) {
  const drawer = drawerCarrito();
  if (!drawer) return;
  const lista = drawer.querySelector(".drawer-carrito-lista"), resumen = drawer.querySelector(".drawer-carrito-resumen");
  if (!lista || !resumen) return;
  if (!items.length) {
    lista.innerHTML = '<section class="drawer-carrito-vacio"><svg class="icon-ui drawer-carrito-icono" data-icono-local="carrito" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4h2l2.2 11h10.9l2-8H6.2"></path><circle cx="9" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg><strong>Tu carrito está vacío</strong><p>Encuentra los repuestos que necesitas</p><a class="boton" href="productos.html">Ver productos</a></section>';
    resumen.hidden = true;
    cargarIconosLocales(lista);
    return;
  }
  lista.replaceChildren();
  items.forEach(p => {
    const precio = precioEfectivo(p), precioOriginal = Number(p.precioItbms), articulo = document.createElement("article");
    articulo.className = "drawer-carrito-item";
    articulo.innerHTML = '<img src="' + escapar(p.imagen) + '" alt=""><div class="drawer-carrito-detalle"><small>Código: ' + escapar(p.codParte || p.id) + '</small><h3></h3><p><strong>' + dinero(precio) + '</strong>' + (precio < precioOriginal ? ' <s>' + dinero(precioOriginal) + '</s>' : '') + '</p><div class="drawer-cantidad"><button type="button" data-drawer-restar aria-label="Disminuir cantidad">−</button><span aria-label="Cantidad">' + p.cantidad + '</span><button type="button" data-drawer-sumar aria-label="Aumentar cantidad">+</button></div></div><div class="drawer-carrito-importe"><button type="button" data-drawer-eliminar aria-label="Eliminar producto">×</button><strong>' + dinero(redondearDinero(precio * p.cantidad)) + '</strong></div>';
    articulo.querySelector("h3").textContent = p.nombre;
    const imagen = articulo.querySelector("img");
    imagen.dataset.intento = "1";
    imagen.onerror = () => manejarImagenAutomatica(imagen, p);
    articulo.querySelector("[data-drawer-restar]").onclick = () => cambiarCantidad(p.id, -1);
    articulo.querySelector("[data-drawer-sumar]").onclick = () => cambiarCantidad(p.id, 1);
    articulo.querySelector("[data-drawer-eliminar]").onclick = () => eliminarProducto(p.id);
    lista.append(articulo);
    normalizarBotonesCerrar(articulo);
  });
  const datos = resumenVenta(items);
  resumen.hidden = false;
  resumen.innerHTML = '<dl><div><dt>Subtotal neto</dt><dd>' + dinero(datos.baseImponible) + '</dd></div>' + (datos.monto ? '<div class="drawer-descuento"><dt>Descuentos</dt><dd>-' + dinero(datos.monto) + '</dd></div>' : '') + '<div><dt>ITBMS incluido</dt><dd>' + dinero(datos.itbms) + '</dd></div><div class="drawer-total"><dt>Total</dt><dd>' + dinero(datos.total) + '</dd></div></dl><div class="drawer-carrito-acciones"><a class="boton-secundario" href="carrito.html">Ver carrito completo</a><a class="boton" href="carrito.html#checkout">Finalizar compra</a></div>';
}
function montarDrawerCarrito() {
  if (drawerCarrito()) return;
  const drawer = document.createElement("aside");
  drawer.id = "drawerCarritoMarin";
  drawer.className = "drawer-carrito";
  drawer.hidden = true;
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-hidden", "true");
  drawer.setAttribute("aria-labelledby", "tituloDrawerCarrito");
  drawer.innerHTML = '<div class="drawer-carrito-fondo" data-drawer-cerrar></div><section class="drawer-carrito-panel"><header><div><p class="eyebrow">Compra rápida</p><h2 id="tituloDrawerCarrito">Mi carrito</h2></div><button type="button" class="drawer-carrito-cerrar" data-drawer-cerrar aria-label="Cerrar carrito">×</button></header><div class="drawer-carrito-lista" aria-live="polite"></div><footer class="drawer-carrito-resumen"></footer></section>';
  normalizarBotonesCerrar(drawer);
  document.body.append(drawer);
  drawer.querySelectorAll("[data-drawer-cerrar]").forEach(boton => boton.onclick = cerrarDrawerCarrito);
  window.addEventListener("storage", evento => {
    if (![CLAVE_CARRITO, CLAVE_DESCUENTO].includes(evento.key)) return;
    contador();
    mostrarCarrito();
  });
  drawer.addEventListener("keydown", evento => {
    if (evento.key === "Escape") return cerrarDrawerCarrito();
    if (evento.key !== "Tab") return;
    const foco = [...drawer.querySelectorAll('button:not([disabled]),a[href],input:not([disabled])')].filter(elemento => !elemento.hidden && elemento.offsetParent !== null);
    if (!foco.length) return;
    const primero = foco[0], ultimo = foco[foco.length - 1];
    if (evento.shiftKey && document.activeElement === primero) { evento.preventDefault(); ultimo.focus() }
    else if (!evento.shiftKey && document.activeElement === ultimo) { evento.preventDefault(); primero.focus() }
  });
  document.querySelectorAll(".cart-pill").forEach(enlace => enlace.addEventListener("click", evento => { evento.preventDefault(); abrirDrawerCarrito(enlace) }));
  renderizarDrawerCarrito();
}
function actualizarEstadoCheckout(items = carrito()) { const boton = q("#formularioCompra button[type=submit]"); if (!boton) return; const vacio = !items.length; boton.disabled = vacio; boton.setAttribute("aria-disabled", String(vacio)); boton.title = vacio ? "Agrega productos al carrito para continuar" : "" }
function montarCheckout() {
  const pagina = q(".contact-page");
  if (!pagina || q("#formularioCompra")) return;
  const seccion = document.createElement("section");
  seccion.className = "checkout-section";
  seccion.innerHTML = '<p class="eyebrow">Compra asistida</p><h2>Confirma tu pedido</h2><form id="formularioCompra"><label>Nombre completo<input name="nombre" required></label><label>Cédula / ID<input name="cedula" required></label><label>Correo electrónico<input name="correo" type="email" required></label><label>Teléfono<input name="telefono" type="tel" required></label><label>Dirección de entrega<textarea name="direccion" required></textarea></label><label>Tipo de entrega<select name="entrega" required><option value="">Seleccione una opción</option><option>Retiro en sucursal La Chorrera</option><option>Envío a domicilio</option></select></label><label>Método de pago<select name="metodo" required><option value="">Seleccione una opción</option><option>Yappy</option><option>Transferencia Bancaria</option><option>Tarjeta (POS simulado)</option><option>Pago Contra Entrega</option></select></label><button>Confirmar compra y generar factura</button></form><div id="mensajeCompra" aria-live="polite"></div>';
  pagina.append(seccion)
}
function escapar(v) { return String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])) }
const CLAVE_RECIBOS = "historialRecibosMarin";
function instruccionesPago(metodo) { return ({ Yappy: "Yappy Comercial: +507 6421-1399 · Directorio Repuestos y Servicios Marín.", "Transferencia Bancaria": "Transferencia bancaria: pago validado con la referencia declarada.", "Tarjeta de Crédito / Débito o PayPal": "Pago procesado y capturado mediante PayPal.", "Pago Contra Entrega": "Orden confirmada. El pago se realizará al recibir o retirar el pedido." })[metodo] || "" }
function numeroUnico(prefijo) { const aleatorio = globalThis.crypto?.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] % 1000000 : Math.floor(Math.random() * 1000000); return prefijo + "-" + String(aleatorio).padStart(6, "0") }
function telefonoWhatsApp(valor) { const limpio = String(valor || "").replace(/\D/g, ""); return limpio.length === 8 ? "507" + limpio : limpio }
function textoRecibo(recibo) { return ["REPUESTOS Y SERVICIOS MARÍN", "RECIBO OFICIAL " + recibo.numeroRecibo, "Transacción: " + recibo.transaccionId, "Estado: " + recibo.estado, "Fecha: " + recibo.fecha, "Cliente: " + recibo.cliente.nombre + " · " + recibo.cliente.telefono, "", "ARTÍCULOS", ...recibo.items.map(i => i.codigo + " · " + i.nombre + " x" + i.cantidad + " · " + dinero(i.subtotal)), "", "Subtotal neto: " + dinero(recibo.subtotalNeto), "ITBMS (7%): " + dinero(recibo.itbms), recibo.descuentoPorcentaje ? "Descuento (" + recibo.descuentoPorcentaje + "%): -" + dinero(recibo.descuentoMonto) : "", "TOTAL PAGADO: " + dinero(recibo.total)].filter(Boolean).join("\n") }
function descargarRecibo(recibo) { const archivo = new Blob([textoRecibo(recibo)], { type: "text/plain;charset=utf-8" }), enlace = document.createElement("a"); enlace.href = URL.createObjectURL(archivo); enlace.download = recibo.numeroRecibo + ".txt"; enlace.click(); setTimeout(() => URL.revokeObjectURL(enlace.href), 1000) }
function fechaArchivoRecibo(recibo) { let fecha = recibo?.fechaISO ? new Date(recibo.fechaISO) : new Date("invalid"); if (Number.isNaN(fecha.getTime())) { const coincidencia = String(recibo?.fecha || "").match(/(\d{1,2})\s+de\s+([a-záéíóúñ]+)\s+de\s+(\d{4})/i), meses = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 }; if (coincidencia && meses[coincidencia[2].toLowerCase()] !== undefined) fecha = new Date(Number(coincidencia[3]), meses[coincidencia[2].toLowerCase()], Number(coincidencia[1])); } const valida = !Number.isNaN(fecha.getTime()) ? fecha : new Date(); return valida.getFullYear() + "-" + String(valida.getMonth() + 1).padStart(2, "0") + "-" + String(valida.getDate()).padStart(2, "0") }
function nombreArchivoPdf(recibo) { const tipo = /^FAC/i.test(String(recibo?.numeroRecibo || "")) ? "Factura" : "Recibo", numero = String(recibo?.numeroRecibo || "000000").replace(/^(FAC|REC)-?/i, "").replace(/[^a-z0-9]/gi, "") || "000000"; return tipo + "_Marin_" + numero + "_" + fechaArchivoRecibo(recibo) + ".pdf" }
function cargarLogoParaPdf() { return new Promise(resolver => { const imagen = new Image(); imagen.onload = () => { try { const lienzo = document.createElement("canvas"), lado = Math.max(imagen.naturalWidth, imagen.naturalHeight), contexto = lienzo.getContext("2d"); lienzo.width = lado; lienzo.height = lado; contexto.drawImage(imagen, 0, 0, lado, lado); resolver(lienzo.toDataURL("image/png")) } catch { resolver("") } }; imagen.onerror = () => resolver(""); imagen.src = "imagenes/logo.png" }) }
async function guardarPdfRecibo(recibo) {
  const Constructor = globalThis.jspdf?.jsPDF;
  if (!Constructor || !globalThis.jspdf) return toast("No se pudo cargar la biblioteca PDF local.");
  try {
    const doc = new Constructor({ orientation: "p", unit: "mm", format: "a4", putOnlyUsedFonts: true, compress: true }), ancho = doc.internal.pageSize.getWidth(), margen = 14, logo = await cargarLogoParaPdf(), demo = Boolean(recibo.demostracion), pagado = /COMPLETED|VALIDADO|CAPTURED|DEMO APPROVED/i.test(String(recibo.estado));
    doc.setProperties({ title: recibo.numeroRecibo, subject: "Comprobante comercial", author: "Repuestos y Servicios Marín", creator: "Repuestos y Servicios Marín" });
    doc.setFillColor(5, 22, 26); doc.rect(0, 0, ancho, 42, "F");
    if (logo) doc.addImage(logo, "PNG", margen, 7, 27, 27);
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(15); doc.text("Repuestos y Servicios Marín", logo ? 45 : margen, 16);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8.5); doc.text("19 B Nte. 355-7, La Chorrera, Panamá Oeste", logo ? 45 : margen, 22); doc.text("Tel/WhatsApp: +507 6421-1399 · rep.marin70@gmail.com", logo ? 45 : margen, 27);
    doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.text((demo ? "FACTURA DE DEMOSTRACIÓN" : (pagado ? "RECIBO OFICIAL" : "COMPROBANTE DE PEDIDO")) + " · " + recibo.numeroRecibo, ancho - margen, 12, { align: "right" });
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.text(recibo.fecha, ancho - margen, 18, { align: "right" }); doc.text(demo && pagado ? "PAGO SIMULADO APROBADO · SIN VALIDEZ FISCAL" : (pagado ? "PAGO CONFIRMADO" : "PAGO PENDIENTE DE VERIFICACIÓN"), ancho - margen, 24, { align: "right" }); if (demo) { doc.setFontSize(7); doc.text("Demostración académica; no representa una transacción bancaria real.", ancho - margen, 30, { align: "right" }); }
    doc.setTextColor(7, 46, 51); doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.text("Datos del cliente", margen, 53);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8.5); const cliente = [recibo.cliente.nombre, "Cédula: " + recibo.cliente.cedula, recibo.cliente.correo, "Teléfono: " + recibo.cliente.telefono, recibo.cliente.direccion, "Entrega: " + recibo.cliente.entrega, "Método de pago: " + recibo.cliente.metodo, "Referencia: " + (recibo.cliente.referencia || "No aplica"), "Vendedor: " + recibo.vendedor, "Estado: " + recibo.estado];
    doc.text(cliente, margen, 58, { lineHeightFactor: 1.45 });
    const filas = recibo.items.map(item => [item.codigo, item.nombre, String(item.cantidad), dinero(item.precio), dinero(item.subtotal)]);
    if (typeof doc.autoTable !== "function") throw new Error("AutoTable no está disponible.");
    doc.autoTable({ startY: 100, head: [["Código", "Descripción", "Cant.", "Precio unit.", "Subtotal"]], body: filas, theme: "grid", margin: { left: margen, right: margen, bottom: 25 }, styles: { font: "helvetica", fontSize: 8, cellPadding: 2.5, textColor: [7, 46, 51], lineColor: [220, 230, 235], lineWidth: .15 }, headStyles: { fillColor: [12, 112, 117], textColor: [255, 255, 255], fontStyle: "bold" }, columnStyles: { 2: { halign: "center", cellWidth: 14 }, 3: { halign: "right", cellWidth: 30 }, 4: { halign: "right", cellWidth: 30 } }, didDrawPage: () => { const alto = doc.internal.pageSize.getHeight(); doc.setDrawColor(12, 112, 117); doc.line(margen, alto - 15, ancho - margen, alto - 15); doc.setTextColor(41, 77, 97); doc.setFontSize(7); doc.text("Repuestos y Servicios Marín · " + recibo.numeroRecibo, margen, alto - 10); doc.text("Página " + doc.internal.getNumberOfPages(), ancho - margen, alto - 10, { align: "right" }) } });
    let y = doc.lastAutoTable.finalY + 8; if (y > 248) { doc.addPage(); y = 20 }
    doc.setFillColor(234, 251, 244); doc.roundedRect(margen, y, ancho - margen * 2, 42, 3, 3, "F"); doc.setTextColor(7, 46, 51); doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.text("Resumen comercial", margen + 5, y + 8); doc.setFont("helvetica", "normal"); doc.setFontSize(8.5);
    const resumen = [["Subtotal neto", dinero(recibo.subtotalNeto)], ["ITBMS (7%)", dinero(recibo.itbms)], ...(recibo.descuentoPorcentaje ? [["Descuento aplicado (" + recibo.descuentoPorcentaje + "%)", "-" + dinero(recibo.descuentoMonto)]] : []), [pagado ? "TOTAL PAGADO" : "TOTAL DEL PEDIDO", dinero(recibo.total)]];
    resumen.forEach((fila, indice) => { const yy = y + 15 + indice * 6; doc.setFont("helvetica", indice === resumen.length - 1 ? "bold" : "normal"); doc.text(fila[0], margen + 5, yy); doc.text(fila[1], ancho - margen - 5, yy, { align: "right" }) });
    doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.text("Instrucciones de pago", margen, y + 52); doc.setFont("helvetica", "normal"); doc.setFontSize(8); const instrucciones = doc.splitTextToSize(instruccionesPago(recibo.cliente.metodo), ancho - margen * 2); doc.text(instrucciones, margen, y + 57);
    doc.save(nombreArchivoPdf(recibo));
    toast("PDF generado correctamente")
  } catch (error) { toast("No fue posible generar el PDF: " + (error?.message || "verifica la biblioteca local.")) }
}
function presentarRecibo(recibo) { mostrarReciboBase(recibo); const acciones = q("#reciboOficial .acciones-recibo"); if (!acciones) return; const crear = (id, icono, texto, accion) => { const boton = document.createElement("button"); boton.type = "button"; boton.dataset.recibo = id; boton.innerHTML = iconoAccion(icono, "accion-recibo-icono") + "<span>" + texto + "</span>"; boton.onclick = accion; acciones.append(boton); return boton }; acciones.replaceChildren(); crear("print", "print", "Imprimir", () => window.print()); crear("pdf", "fileDownload", "Guardar PDF", () => guardarPdfRecibo(recibo)); crear("email", "mail", "Reenviar por Correo", () => { location.href = "mailto:rep.marin70@gmail.com?cc=" + encodeURIComponent(recibo.cliente.correo) + "&subject=" + encodeURIComponent("Recibo Oficial " + recibo.numeroRecibo) + "&body=" + encodeURIComponent(textoRecibo(recibo)) }); crear("store", "phone", "WhatsApp de la Tienda", () => abrirWhatsApp(recibo, "50764211399")); crear("client", "phone", "WhatsApp del Cliente", () => abrirWhatsApp(recibo, recibo.cliente.telefono)); cargarIconosLocales(acciones) }
const mostrarReciboBase = mostrarRecibo;
mostrarRecibo = presentarRecibo;
function abrirWhatsApp(recibo, telefono) { const numero = telefonoWhatsApp(telefono); if (!numero) return toast("No hay un teléfono válido para WhatsApp"); window.open("https://wa.me/" + numero + "?text=" + encodeURIComponent(textoRecibo(recibo)), "_blank", "noopener") }
async function enviarReciboCorreo() { const estado = q("#estadoEnvioCorreo"); if (estado) estado.textContent = "El envío de correo está deshabilitado en esta demostración académica." }
function mostrarRecibo(recibo) { const mensaje = q("#mensajeCompra"); if (!mensaje) return; const filas = recibo.items.map(i => "<tr><td>" + escapar(i.codigo) + "</td><td>" + escapar(i.nombre) + "</td><td>" + i.cantidad + "</td><td>" + dinero(i.precio) + "</td><td>" + dinero(i.subtotal) + "</td></tr>").join(""); mensaje.innerHTML = '<section id="reciboOficial" class="factura-contenedor recibo-oficial"><header><p class="eyebrow">RECIBO OFICIAL DE PAGO</p><h2>Repuestos y Servicios Marín</h2><p>19 B Nte. 355-7, La Chorrera, Panamá Oeste · Tel/WhatsApp: +507 6421-1399 · rep.marin70@gmail.com</p><p class="sello-pagado">PAGADO / TRANSACCIÓN COMPLETADA</p></header><div class="factura-meta"><strong>' + escapar(recibo.numeroRecibo) + '</strong><span>' + escapar(recibo.fecha) + '</span></div><p><strong>ID de transacción:</strong> ' + escapar(recibo.transaccionId) + '</p><h3>Datos del cliente</h3><p><strong>' + escapar(recibo.cliente.nombre) + '</strong><br>Cédula: ' + escapar(recibo.cliente.cedula) + ' · ' + escapar(recibo.cliente.correo) + '<br>Tel/WhatsApp: ' + escapar(recibo.cliente.telefono) + '<br>' + escapar(recibo.cliente.direccion) + '<br>Entrega: ' + escapar(recibo.cliente.entrega) + ' · Pago: ' + escapar(recibo.cliente.metodo) + '<br>Vendedor: ' + escapar(recibo.vendedor) + '</p><table class="tabla-factura"><thead><tr><th>Código</th><th>Descripción</th><th>Cant.</th><th>Precio unit.</th><th>Subtotal</th></tr></thead><tbody>' + filas + '</tbody><tfoot><tr><th colspan="4">Subtotal neto</th><td>' + dinero(recibo.subtotalNeto) + '</td></tr><tr><th colspan="4">ITBMS (7%)</th><td>' + dinero(recibo.itbms) + '</td></tr>' + (recibo.descuentoPorcentaje ? '<tr><th colspan="4">Descuento aplicado (' + recibo.descuentoPorcentaje + '%)</th><td>-' + dinero(recibo.descuentoMonto) + '</td></tr>' : '') + '<tr><th colspan="4">TOTAL PAGADO (B/. / USD)</th><th>' + dinero(recibo.total) + '</th></tr></tfoot></table><aside class="instrucciones-pago"><h3>Instrucciones de pago</h3><p>' + escapar(instruccionesPago(recibo.cliente.metodo)) + '</p></aside><p id="estadoEnvioCorreo">Enviando recibo por correo…</p><div class="acciones-recibo"><button type="button" data-recibo="print">🖨️ Imprimir / Guardar Recibo en PDF</button><button type="button" data-recibo="download">⬇️ Descargar Recibo (.txt)</button><button type="button" data-recibo="email">📧 Reenviar por Correo</button><button type="button" data-recibo="store">💬 WhatsApp de la Tienda</button><button type="button" data-recibo="client">📲 WhatsApp del Cliente</button></div></section>'; mensaje.querySelector('[data-recibo="print"]').onclick = () => window.print(); mensaje.querySelector('[data-recibo="download"]').onclick = () => descargarRecibo(recibo); mensaje.querySelector('[data-recibo="email"]').onclick = () => { location.href = "mailto:rep.marin70@gmail.com?cc=" + encodeURIComponent(recibo.cliente.correo) + "&subject=" + encodeURIComponent("Recibo Oficial " + recibo.numeroRecibo) + "&body=" + encodeURIComponent(textoRecibo(recibo)) }; mensaje.querySelector('[data-recibo="store"]').onclick = () => abrirWhatsApp(recibo, "50764211399"); mensaje.querySelector('[data-recibo="client"]').onclick = () => abrirWhatsApp(recibo, recibo.cliente.telefono); mensaje.scrollIntoView({ behavior: "smooth" }); enviarReciboCorreo(recibo) }
function ajustarEstadoRecibo(recibo) { const sello = q("#reciboOficial .sello-pagado"), pagado = /COMPLETED|VALIDADO|CAPTURED/i.test(String(recibo.estado)); if (!sello) return pagado; const reciboOficial = q("#reciboOficial"), encabezado = reciboOficial?.querySelector(".eyebrow"), total = reciboOficial?.querySelector("tfoot tr:last-child th:first-child"); sello.textContent = pagado ? "PAGO CONFIRMADO / TRANSACCIÓN COMPLETADA" : "PEDIDO RECIBIDO / PAGO PENDIENTE"; sello.classList.toggle("pedido-pendiente", !pagado); if (!pagado) { if (encabezado) encabezado.textContent = "COMPROBANTE DE PEDIDO"; if (total) total.textContent = "TOTAL DEL PEDIDO (B/. / USD)" } return pagado }
function finalizarCompra(form, datos, transaccionId, estado) { const items = carrito(), actual = inventario(), sinStock = items.find(item => (actual.find(p => p.id === item.id)?.stock || 0) < item.cantidad); if (!items.length || sinStock) { toast(sinStock ? "Stock insuficiente: " + sinStock.nombre : "El carrito está vacío"); return } const venta = resumenVenta(items), subtotalNeto = venta.subtotal / 1.07, usuario = sesion(), vendedor = usuario && ["vendedor", "admin"].includes(usuario.rol) ? usuario.nombre : "Atención general", recibo = { numeroRecibo: numeroUnico("REC"), transaccionId, estado, fecha: new Intl.DateTimeFormat("es-PA", { dateStyle: "full", timeStyle: "medium" }).format(new Date()), cliente: { nombre: String(datos.get("nombre")), cedula: String(datos.get("cedula")), correo: String(datos.get("correo")), telefono: String(datos.get("telefono")), direccion: String(datos.get("direccion")), entrega: String(datos.get("entrega")), metodo: String(datos.get("metodo")), referencia: String(datos.get("referencia") || "") }, vendedor, items: items.map(p => ({ codigo: p.codParte || p.id, nombre: p.nombre, cantidad: p.cantidad, precio: p.precioItbms, subtotal: p.precioItbms * p.cantidad })), subtotalNeto, itbms: venta.subtotal - subtotalNeto, descuentoPorcentaje: venta.porcentaje, descuentoMonto: venta.monto, total: venta.total }; actual.forEach(p => { const vendido = items.find(i => i.id === p.id); if (vendido) p.stock -= vendido.cantidad }); guardar(CLAVE_INVENTARIO, actual); guardar(CLAVE_RECIBOS, [...leer(CLAVE_RECIBOS, []), recibo]); guardarCarrito([]); localStorage.removeItem(CLAVE_DESCUENTO); contador(); form.hidden = true; q("#paypal-button-container")?.setAttribute("hidden", ""); mostrarRecibo(recibo); reproducirSonidoAccion(); const pagoConfirmado = ajustarEstadoRecibo(recibo); if (pagoConfirmado) { triggerClickSpark(q("#reciboOficial"), { color: "#22C55E", count: 10, radius: 46 }); celebrarFacturacion() } if (form.elements.enviarWhatsApp?.checked) setTimeout(() => abrirWhatsApp(recibo, recibo.cliente.telefono), 300); toast(pagoConfirmado ? "Pago confirmado y recibo oficial generado" : "Pedido registrado; pago pendiente de verificación") }
function configurarCamposPagoOriginal(form) { const metodo = form.elements.metodo, referencia = form.elements.referencia, campo = q("#campoReferencia"), paypalBox = q("#paypal-button-container"); if (!metodo || !referencia) return; const actualizar = () => { const esLocal = ["Yappy", "Transferencia Bancaria"].includes(metodo.value); if (campo) campo.hidden = !esLocal; referencia.disabled = !esLocal; referencia.required = esLocal; if (metodo.value !== "Tarjeta de Crédito / Débito o PayPal") paypalBox?.setAttribute("hidden", "") }; metodo.onchange = actualizar; actualizar() }
function renderizarPayPal(form, datos) { const caja = q("#paypal-button-container"), items = carrito(), venta = resumenVenta(items); if (!caja || !globalThis.paypal?.Buttons) return toast("No se pudo cargar PayPal. Verifica tu conexión e inténtalo nuevamente."); caja.hidden = false; caja.replaceChildren(); globalThis.paypal.Buttons({ createOrder: (_, actions) => actions.order.create({ purchase_units: [{ amount: { currency_code: "USD", value: venta.total.toFixed(2) } }] }), onApprove: async (_, actions) => { try { const detalle = await actions.order.capture(); finalizarCompra(form, datos, detalle.id, detalle.status || "COMPLETED") } catch { toast("PayPal no pudo capturar el pago. El carrito se conservó.") } }, onCancel: () => toast("Pago cancelado. El carrito se conservó."), onError: () => toast("Ocurrió un error con PayPal. El carrito se conservó.") }).render("#paypal-button-container") }
function compraOriginal(form) { const formReal = form || q("#formularioCompra"); if (!formReal) return; configurarCamposPagoOriginal(formReal) }
function abrirInventario() {
  if (!esRol("admin", "gerente")) return pedirAcceso();
  const contenido = document.createElement("div"), tabla = document.createElement("div");
  contenido.innerHTML = '<p>Panel de Inventario: precios internos visibles solo para ' + rolEtiqueta(sesion().rol) + '.</p><label>Escáner / código de barras<input id="scannerInventario" placeholder="Escanee o escriba un código"></label><form id="nuevoProducto"><h3>Agregar producto</h3><input name="id" placeholder="ID" required><input name="codigoBarras" placeholder="Código de barras" required><input name="nombre" placeholder="Nombre" required><select name="categoria"><option value="repuestos-refrigeradora">Refrigeradoras</option><option value="repuestos-estufa">Estufas</option><option value="repuestos-lavadora">Lavadoras</option><option value="repuestos-secadora">Secadoras</option><option value="ferreteria">Ferretería</option><option value="equipos">Equipos</option></select><input name="precioCosto" type="number" step="0.01" placeholder="Costo" required><input name="precioSinItbms" type="number" step="0.01" placeholder="Sin ITBMS" required><input name="precioItbms" type="number" step="0.01" placeholder="Con ITBMS" required><input name="stock" type="number" placeholder="Stock" required><button>Agregar</button></form>';
  contenido.append(tabla);
  const pintar = texto => {
    const filas = inventario().filter(p => [p.id, p.codigoBarras, p.nombre].join(" ").toLowerCase().includes(texto.toLowerCase())).map(p => '<tr><td>' + p.id + '</td><td>' + escapar(p.nombre) + '</td><td>' + p.stock + '</td><td>' + dinero(p.precioCosto) + ' / ' + dinero(p.precioSinItbms) + ' / ' + dinero(p.precioItbms) + '</td><td><button data-stock="' + p.id + '">Stock</button><button data-del="' + p.id + '">Eliminar</button></td></tr>').join("");
    tabla.innerHTML = '<table class="tabla-inventario"><thead><tr><th>ID</th><th>Producto</th><th>Stock</th><th>Costo / sin / con ITBMS</th><th>Acciones</th></tr></thead><tbody>' + filas + '</tbody></table>';
    tabla.querySelectorAll("[data-stock]").forEach(b => b.onclick = () => {
      const p = producto(b.dataset.stock), nuevo = Number(prompt("Nuevo stock para " + p.nombre, p.stock));
      if (Number.isInteger(nuevo) && nuevo >= 0) {
        const datos = inventario();
        datos.find(i => i.id === p.id).stock = nuevo;
        guardar(CLAVE_INVENTARIO, datos);
        pintar("")
      }
    });
    tabla.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      if (confirm("¿Eliminar producto del inventario?")) {
        guardar(CLAVE_INVENTARIO, inventario().filter(p => p.id !== b.dataset.del));
        pintar("")
      }
    })
  };
  contenido.querySelector("#scannerInventario").oninput = e => pintar(e.target.value);
  contenido.querySelector("#nuevoProducto").onsubmit = e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget), id = String(d.get("id")).trim();
    if (producto(id)) return toast("Ese ID ya existe");
    const datos = inventario();
    datos.push({ id, codigoBarras: String(d.get("codigoBarras")), codParte: id, nombre: String(d.get("nombre")), categoria: String(d.get("categoria")), descripcion: "Producto agregado desde Inventario.", precioCosto: Number(d.get("precioCosto")), precioSinItbms: Number(d.get("precioSinItbms")), precioItbms: Number(d.get("precioItbms")), stock: Number(d.get("stock")), imagen: "imagenes/prod_" + id + ".png" });
    guardar(CLAVE_INVENTARIO, datos);
    e.currentTarget.reset();
    pintar("");
    toast("Producto agregado")
  };
  pintar("");
  modal("Panel de Inventario", contenido)
}
function abrirGestionUsuariosLegacy() {
  if (!esRol("admin")) return pedirAcceso();
  const contenido = document.createElement("div"), pintar = () => {
    contenido.innerHTML = '<h3>Gestión de Usuarios</h3><form id="crearUsuario"><input name="nombre" placeholder="Nombre" required><input name="email" type="email" placeholder="Correo" required><input name="password" placeholder="Contraseña" required><select name="rol"><option value="usuario">Cliente</option><option value="vendedor">Vendedor</option><option value="gerente">Gerente</option><option value="admin">Admin</option></select><button>Crear usuario</button></form><div id="tablaUsuarios"></div>';
    const filas = usuarios().map(u => '<tr><td>' + escapar(u.nombre) + '</td><td>' + escapar(u.email) + '</td><td><select data-rol="' + escapar(u.email) + '"><option value="usuario">Cliente</option><option value="vendedor">Vendedor</option><option value="gerente">Gerente</option><option value="admin">Admin</option></select></td><td><button data-user-del="' + escapar(u.email) + '">Eliminar</button></td></tr>').join("");
    contenido.querySelector("#tablaUsuarios").innerHTML = '<table class="tabla-inventario"><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th></th></tr></thead><tbody>' + filas + '</tbody></table>';
    contenido.querySelectorAll("[data-rol]").forEach(s => {
      s.value = usuarios().find(u => u.email === s.dataset.rol).rol;
      s.onchange = () => {
        const datos = usuarios();
        datos.find(u => u.email === s.dataset.rol).rol = s.value;
        guardar(CLAVE_USUARIOS, datos);
        actualizarInterfaz();
        toast("Rol actualizado")
      }
    });
    contenido.querySelectorAll("[data-user-del]").forEach(b => b.onclick = () => {
      if (b.dataset.userDel === sesion().email) return toast("No puedes eliminar tu propia cuenta");
      if (confirm("¿Eliminar usuario?")) {
        guardar(CLAVE_USUARIOS, usuarios().filter(u => u.email !== b.dataset.userDel));
        pintar()
      }
    });
    contenido.querySelector("#crearUsuario").onsubmit = e => {
      e.preventDefault();
      const d = new FormData(e.currentTarget), email = String(d.get("email")).toLowerCase();
      if (usuarios().some(u => u.email === email)) return toast("Correo ya existente");
      const datos = usuarios();
      datos.push({ nombre: String(d.get("nombre")), email, password: String(d.get("password")), rol: String(d.get("rol")) });
      guardar(CLAVE_USUARIOS, datos);
      pintar()
    }
  };
  pintar();
  modal("Gestión de Usuarios", contenido)
}
document.addEventListener("DOMContentLoaded", () => {
  usuarios();
  montarCheckout();
  actualizarInterfaz();
  aplicarInterfazComercial();
  iniciarTemaYFooter();
  normalizarPieComercial();
  normalizarIconosUI();
  normalizarCarruselMarcas();
  insertarLogosPagoCheckout();
  prepararRecursosLocales();
  montarDrawerCarrito();
  mostrarCarrito();
  compra();
  document.querySelectorAll(".admin-link").forEach(a => {
    a.href = "inventario.html";
    a.onclick = null
  });
  const estiloImpresion = document.createElement("style");
  estiloImpresion.media = "print";
  estiloImpresion.textContent = "body>*{display:block!important;visibility:hidden!important}#mensajeCompra,#mensajeCompra *{visibility:visible!important}#mensajeCompra{position:absolute!important;top:0;left:0;width:100%}.factura-contenedor{margin:0!important;border:0!important;box-shadow:none!important}.boton-imprimir{display:none!important}";
  document.head.append(estiloImpresion)
});


function iniciarPaginaInventario() {
  const app = q("#inventarioApp");
  if (!app) return;
  const usuario = sesion();
  if (!usuario || !["admin", "gerente"].includes(usuario.rol)) {
    app.innerHTML = '<section class="acceso-restringido"><p class="eyebrow">Área privada</p><h1>Acceso restringido a Gerencia y Administración</h1><p>Inicia sesión con una cuenta autorizada para gestionar inventario y usuarios.</p><button id="accederInventario">Iniciar sesión</button></section>';
    q("#accederInventario").onclick = abrirAuth;
    return
  } app.innerHTML = '<section class="inventario-cabecera"><p class="eyebrow">Panel interno · Repuestos y Servicios Marín</p><h1>Gestión de Inventario</h1><p class="inventario-descripcion">Control administrativo de productos, existencias, precios y operaciones de almacén.</p><p class="inventario-sesion">Sesión: <strong>' + escapar(usuario.nombre) + '</strong> · ' + rolEtiqueta(usuario.rol) + '</p></section><div class="inventario-tabs"><button class="activo" data-tab="inv">📦 Gestión de Inventario</button>' + (usuario.rol === "admin" ? '<button data-tab="users">👥 Gestión de Usuarios</button>' : '') + '</div><section id="tabInventario"></section><section id="tabUsuarios" hidden></section>';
  app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
    app.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("activo", x === b));
    q("#tabInventario").hidden = b.dataset.tab !== "inv";
    q("#tabUsuarios").hidden = b.dataset.tab !== "users";
    if (b.dataset.tab === "users") renderUsuariosPagina()
  });
  renderInventarioPagina()
}
function kpisInventario(items) {
  const stock = items.reduce((s, p) => s + Number(p.stock || 0), 0), costo = items.reduce((s, p) => s + p.stock * p.precioCosto, 0), venta = items.reduce((s, p) => s + p.stock * p.precioItbms, 0), bajos = items.filter(p => p.stock <= 5).length;
  return '<div class="kpis-inventario"><article><small>Total de productos</small><strong>' + items.length + '</strong></article><article><small>Unidades en stock</small><strong>' + stock + '</strong></article><article><small>Valor costo</small><strong>' + dinero(costo) + '</strong></article><article><small>Valor venta con ITBMS</small><strong>' + dinero(venta) + '</strong></article><article><small>Alertas stock bajo</small><strong>' + bajos + '</strong></article></div>'
}
function renderInventarioPagina() {
  const panel = q("#tabInventario");
  if (!panel) return;
  const items = inventario();
  panel.innerHTML = kpisInventario(items) + '<section class="scanner-bar"><strong>🔫 Modo Escáner de Código de Barras</strong><input id="inputEscaner" autocomplete="off" placeholder="Enfoque aquí y escanee — Enter para buscar"><button id="activarEscaner">Enfocar escáner</button><small>Compatible con lectores USB/Bluetooth HID.</small></section><section class="herramientas-inventario"><input id="buscarInventario" placeholder="Buscar ID, código, parte o nombre" aria-label="Buscar inventario"><select id="categoriaInventario" aria-label="Filtrar por categoría"><option value="">Todas las categorías</option><option value="repuestos-refrigeradora">Refrigeradoras</option><option value="repuestos-estufa">Estufas</option><option value="repuestos-lavadora">Lavadoras</option><option value="repuestos-secadora">Secadoras</option><option value="ferreteria">Ferretería</option><option value="equipos">Equipos</option></select><button id="nuevoInventario">Añadir producto</button><label class="boton">Importar CSV<input id="importarCsv" type="file" accept=".csv,text/csv" hidden></label><button id="exportarCsv">Exportar CSV</button><button id="exportarJson">Respaldo JSON</button><button id="restaurarBase" class="boton-danger">Restaurar inventario base</button></section><div id="resultadoEscaner"></div><div class="tabla-wrap"><table class="tabla-inventario"><thead><tr><th>ID / códigos</th><th>Producto</th><th>Costo</th><th>Sin ITBMS</th><th>Con ITBMS 7%</th><th>Ganancia</th><th>Stock / valor</th><th>Acciones</th></tr></thead><tbody id="cuerpoInventario"></tbody></table></div>';
  const filtrar = () => pintarTablaInventario(q("#buscarInventario").value, q("#categoriaInventario").value);
  q("#buscarInventario").oninput = filtrar;
  q("#categoriaInventario").onchange = filtrar;
  q("#inputEscaner").onkeydown = e => {
    if (e.key === "Enter") {
      e.preventDefault();
      procesarEscaner(e.currentTarget.value)
    }
  };
  q("#activarEscaner").onclick = () => q("#inputEscaner").focus();
  q("#nuevoInventario").onclick = () => formProducto();
  q("#restaurarBase").onclick = () => {
    if (confirm("¿Restaurar el inventario original? Se perderán cambios locales.")) {
      guardar(CLAVE_INVENTARIO, CATALOGO_INICIAL.map(p => ({ ...p })));
      renderInventarioPagina();
      toast("Inventario base restaurado")
    }
  };
  q("#exportarCsv").onclick = exportarCsv;
  q("#exportarJson").onclick = exportarInventarioJson;
  q("#importarCsv").onchange = importarCsv;
  pintarTablaInventario("", "");
  activarDetectorEscaner()
}
function pintarTablaInventario(texto, categoria) {
  const cuerpo = q("#cuerpoInventario");
  if (!cuerpo) return;
  const t = (texto || "").toLowerCase();
  const filas = inventario().filter(p => (!categoria || p.categoria === categoria) && [p.id, p.codigoBarras, p.codParte, p.nombre].join(" ").toLowerCase().includes(t)).map(p => '<tr data-id="' + escapar(p.id) + '"><td><strong>' + escapar(p.id) + '</strong><br><small>' + escapar(p.codigoBarras) + '<br>' + escapar(p.codParte) + '</small></td><td><div class="producto-tabla"><div class="miniatura-inventario">' + (p.imagen && !p.imagenEliminada ? '<img data-imagen-inventario="' + escapar(p.id) + '" src="' + escapar(p.imagen) + '" alt="">' : iconoCategoria(p.categoria)) + '</div><span><strong>' + escapar(p.nombre) + '</strong><small>' + escapar(p.categoria) + '</small></span></div></td><td>' + dinero(p.precioCosto) + '</td><td>' + dinero(p.precioSinItbms) + '</td><td>' + dinero(p.precioItbms) + '</td><td>' + dinero(p.precioSinItbms - p.precioCosto) + '</td><td class="' + (p.stock <= 5 ? "stock-bajo" : "") + '"><strong>' + p.stock + '</strong><small>' + dinero(p.stock * p.precioCosto) + '</small></td><td class="acciones-tabla"><button data-edit="' + escapar(p.id) + '">Editar</button><button data-minus="' + escapar(p.id) + '">−</button><button data-plus="' + escapar(p.id) + '">+</button><button data-delete="' + escapar(p.id) + '">Eliminar</button></td></tr>').join("");
  cuerpo.innerHTML = filas || '<tr><td colspan="8">Sin resultados.</td></tr>';
  cuerpo.querySelectorAll("[data-imagen-inventario]").forEach(img => { const p = producto(img.dataset.imagenInventario); img.dataset.intento = "1"; img.onerror = () => manejarImagenAutomatica(img, p) });
  cuerpo.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => formProducto(producto(b.dataset.edit)));
  cuerpo.querySelectorAll("[data-plus],[data-minus]").forEach(b => b.onclick = () => ajustarStock(b.dataset.plus || b.dataset.minus, b.dataset.plus ? 1 : -1));
  cuerpo.querySelectorAll("[data-delete]").forEach(b => b.onclick = () => {
    if (confirm("¿Eliminar este producto?")) {
      guardar(CLAVE_INVENTARIO, inventario().filter(p => p.id !== b.dataset.delete));
      renderInventarioPagina()
    }
  })
}
function ajustarStock(id, cambio) {
  const items = inventario(), p = items.find(x => x.id === id);
  if (!p) return;
  p.stock = Math.max(0, Number(p.stock) + cambio);
  guardar(CLAVE_INVENTARIO, items);
  renderInventarioPagina()
}
function procesarEscaner(codigo) {
  const valor = String(codigo || "").trim();
  if (!valor) return;
  const p = inventario().find(x => [x.codigoBarras, x.codParte, x.id].includes(valor));
  q("#inputEscaner").value = "";
  if (!p) {
    formProducto(null, valor);
    return
  } const salida = q("#resultadoEscaner");
  salida.innerHTML = '<section class="producto-escaneado"><div class="producto-escaneado-identidad"><small>Producto encontrado</small><strong>' + escapar(p.nombre) + '</strong><span>Stock actual: <b>' + p.stock + '</b></span></div><label class="cantidad-escaneada">+/- N <input id="cantidadEscaner" type="number" value="1" min="1" aria-label="Cantidad a ajustar"></label><div class="acciones-escaneadas"><button id="sumarEscaneo">Sumar stock</button><button id="restarEscaneo">Restar stock</button><button id="editarEscaneo" class="boton-secundario">Editar</button></div></section>';
  q("#sumarEscaneo").onclick = () => {
    ajustarStock(p.id, Number(q("#cantidadEscaner").value) || 1);
    toast("Stock actualizado")
  };
  q("#restarEscaneo").onclick = () => {
    ajustarStock(p.id, -(Number(q("#cantidadEscaner").value) || 1));
    toast("Stock actualizado")
  };
  q("#editarEscaneo").onclick = () => formProducto(p);
  document.querySelector('[data-id="' + CSS.escape(p.id) + '"]')?.classList.add("resaltado-escaneo")
}
let bufferEscaner = "", tiempoEscaner = 0, detectorEscanerActivo = false;

function activarDetectorEscaner() {
  if (detectorEscanerActivo) return;
  detectorEscanerActivo = true;
  document.addEventListener("keydown", e => {
    if (!q("#inputEscaner") || e.ctrlKey || e.altKey || document.activeElement?.closest?.(".buscador-global")) return;
    const ahora = Date.now();
    if (ahora - tiempoEscaner > 90) bufferEscaner = "";
    tiempoEscaner = ahora;
    if (e.key === "Enter") {
      if (bufferEscaner.length >= 3) {
        procesarEscaner(bufferEscaner);
        bufferEscaner = "";
        e.preventDefault()
      } return
    } if (e.key.length === 1) bufferEscaner += e.key
  })
}
function bytesDeDataUrl(valor) { const base64 = String(valor || "").split(",")[1] || ""; return Math.ceil(base64.length * .75) }
function formatoBytes(bytes) { return bytes < 1024 ? bytes + " B" : (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + " KB" }
function esImagenDataUrl(valor) { return /^data:image\/(?:jpeg|png|webp);base64,/i.test(String(valor || "")) }
function guardarInventarioSeguro(items) { try { guardar(CLAVE_INVENTARIO, items); return true } catch (error) { if (error?.name === "QuotaExceededError" || /quota/i.test(String(error))) toast("No hay espacio local para esta foto. Conservamos los datos anteriores."); else toast("No fue posible guardar el inventario."); return false } }
function leerArchivoComoDataUrl(archivo) { return new Promise((resolver, rechazar) => { const lector = new FileReader(); lector.onerror = () => rechazar(new Error("No se pudo leer el archivo.")); lector.onload = () => resolver(String(lector.result)); lector.readAsDataURL(archivo) }) }
async function optimizarImagenInventario(archivo) {
  const formatos = ["image/jpeg", "image/png", "image/webp"];
  if (!archivo || !formatos.includes(archivo.type)) throw new Error("Selecciona una imagen JPG, PNG o WEBP válida.");
  if (archivo.size > 12 * 1024 * 1024) throw new Error("La imagen supera el límite de 12 MB.");
  const fuente = await leerArchivoComoDataUrl(archivo), imagen = new Image();
  await new Promise((resolver, rechazar) => { imagen.onload = resolver; imagen.onerror = () => rechazar(new Error("El archivo no contiene una imagen válida.")); imagen.src = fuente });
  const lado = Math.min(800 / imagen.naturalWidth, 800 / imagen.naturalHeight, 1), lienzo = document.createElement("canvas"), contexto = lienzo.getContext("2d");
  let escala = lado, resultado = "", tieneTransparencia = false;
  for (let intento = 0; intento < 4; intento++) {
    lienzo.width = Math.max(1, Math.round(imagen.naturalWidth * escala)); lienzo.height = Math.max(1, Math.round(imagen.naturalHeight * escala)); contexto.clearRect(0, 0, lienzo.width, lienzo.height); contexto.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
    if (intento === 0 && ["image/png", "image/webp"].includes(archivo.type)) { const pixeles = contexto.getImageData(0, 0, lienzo.width, lienzo.height).data; for (let i = 3; i < pixeles.length; i += 4) { if (pixeles[i] < 255) { tieneTransparencia = true; break } } }
    const webp = lienzo.toDataURL("image/webp", intento ? .76 : .82), soportaWebp = webp.startsWith("data:image/webp");
    resultado = soportaWebp ? webp : lienzo.toDataURL(tieneTransparencia ? "image/png" : "image/jpeg", intento ? .76 : .82);
    if (bytesDeDataUrl(resultado) <= 150 * 1024 || escala <= .46) break;
    escala *= .78;
  }
  return { dataUrl: resultado, ancho: lienzo.width, alto: lienzo.height, peso: bytesDeDataUrl(resultado), tipo: resultado.slice(5, resultado.indexOf(";")) }
}
function formProducto(existente, codigo) {
  const p = existente || { id: "", codigoBarras: codigo || "", codParte: "", nombre: "", categoria: "repuestos-refrigeradora", descripcion: "", precioCosto: "", precioSinItbms: "", precioItbms: "", stock: "", imagen: "", imagenEliminada: false, imagenNombre: "" };
  const contenido = document.createElement("div");
  contenido.innerHTML = '<form id="formProductoInventario" class="producto-form-erp"><div class="campos-producto"><p class="nota-formulario">Los precios internos y existencias se actualizan únicamente desde este panel.</p><div class="grid-campos-producto"><label>ID<input name="id" required ' + (existente ? "readonly" : "") + '></label><label>Código de barras<input name="codigoBarras" required></label><label>Código de parte<input name="codParte" required></label><label>Nombre del producto<input name="nombre" required></label><label class="campo-ancho">Descripción<textarea name="descripcion" rows="3"></textarea></label><label>Categoría<select name="categoria"><option value="repuestos-refrigeradora">Refrigeradoras</option><option value="repuestos-estufa">Estufas</option><option value="repuestos-lavadora">Lavadoras</option><option value="repuestos-secadora">Secadoras</option><option value="ferreteria">Ferretería</option><option value="equipos">Equipos</option></select></label><label>Precio de costo<input name="precioCosto" type="number" min="0" step="0.01" required></label><label>Precio sin ITBMS<input name="precioSinItbms" type="number" min="0" step="0.01" required></label><label>Precio con ITBMS 7%<input name="precioItbms" type="number" min="0" step="0.01" required></label><label>Existencias<input name="stock" type="number" min="0" required></label></div></div><aside class="gestion-imagen-producto"><div class="encabezado-imagen"><strong>Fotografía del producto</strong><span>JPG, PNG o WEBP · máx. 12 MB</span></div><div class="visor-imagen"><img id="previewImagenInventario" class="preview-imagen" alt="Vista previa del producto"><div class="preview-sin-imagen" aria-hidden="true">📦<small>Sin fotografía</small></div></div><input id="archivoImagenInventario" type="file" accept="image/jpeg,image/png,image/webp" hidden><div id="zonaCargaImagen" class="zona-carga-imagen" role="button" tabindex="0" aria-label="Seleccionar o arrastrar fotografía"><span>⇧</span><strong>Arrastra una fotografía aquí</strong><small>o selecciónala desde tu computadora</small></div><div class="acciones-imagen"><button type="button" id="seleccionarImagen">Seleccionar imagen</button><button type="button" id="cambiarImagen">Cambiar</button><button type="button" id="eliminarImagen" class="boton-secundario">Eliminar</button></div><p id="estadoImagenInventario" class="estado-imagen" aria-live="polite"></p><button type="button" id="buscarImagenLocal" class="enlace-accion">Buscar coincidencia local</button></aside><div class="acciones-form-producto"><button type="submit">Guardar producto</button></div></form>';
  const f = contenido.querySelector("form");
  ["id", "codigoBarras", "codParte", "nombre", "categoria", "descripcion", "precioCosto", "precioSinItbms", "precioItbms", "stock"].forEach(k => { if (f.elements[k]) f.elements[k].value = p[k] ?? "" });
  if (limiteOfertaRol()) { const oferta = ofertaDe(p.id), gestion = document.createElement("fieldset"); gestion.className = "gestion-ofertas"; gestion.innerHTML = '<legend>Gestión de ofertas</legend><label><input name="ofertaActiva" type="checkbox"> Activar oferta</label><label>Descuento autorizado<select name="ofertaPorcentaje"><option value="0">Sin descuento</option><option value="5">5%</option><option value="10">10%</option>' + (limiteOfertaRol() >= 30 ? '<option value="15">15%</option><option value="20">20%</option><option value="30">30%</option>' : '') + '</select></label><label>Inicio opcional<input name="ofertaInicio" type="date"></label><label>Vencimiento opcional<input name="ofertaVence" type="date"></label><p class="resumen-oferta-admin">Precio original: <b></b><br>Precio en oferta: <strong></strong></p>'; f.querySelector(".campos-producto").append(gestion); f.elements.ofertaActiva.checked = Boolean(oferta.activo); f.elements.ofertaPorcentaje.value = String(Math.min(limiteOfertaRol(), Number(oferta.porcentaje || 0))); f.elements.ofertaInicio.value = oferta.inicio || ""; f.elements.ofertaVence.value = oferta.vence || ""; const actualizarOferta = () => { const base = Number(f.elements.precioItbms.value || 0), descuento = f.elements.ofertaActiva.checked ? Number(f.elements.ofertaPorcentaje.value || 0) : 0; gestion.querySelector("b").textContent = dinero(base); gestion.querySelector("strong").textContent = dinero(redondearDinero(base * (1 - descuento / 100))) };[f.elements.ofertaActiva, f.elements.ofertaPorcentaje, f.elements.precioItbms].forEach(control => control.addEventListener("input", actualizarOferta)); actualizarOferta() }
  const precioSin = f.elements.precioSinItbms, precioIt = f.elements.precioItbms, archivo = contenido.querySelector("#archivoImagenInventario"), preview = contenido.querySelector("#previewImagenInventario"), vacio = contenido.querySelector(".preview-sin-imagen"), estado = contenido.querySelector("#estadoImagenInventario"), zona = contenido.querySelector("#zonaCargaImagen");
  const chip = document.createElement("div"); chip.className = "call-chip"; chip.innerHTML = "<i aria-hidden=\"true\"></i><span>Imagen seleccionada</span><small>local</small>"; estado.before(chip);
  const estadoChip = (mensaje, tipo = "") => { chip.dataset.estado = tipo; chip.querySelector("span").textContent = mensaje };
  let imagenActual = p.imagen || "", imagenEliminada = Boolean(p.imagenEliminada), nombreImagen = p.imagenNombre || (imagenActual && !esImagenDataUrl(imagenActual) ? imagenActual.split("/").pop() : "");
  const actualizarVista = () => { const visible = Boolean(imagenActual) && !imagenEliminada; preview.hidden = !visible; vacio.hidden = visible; if (visible) { preview.dataset.intento = "0"; preview.src = imagenActual; preview.onerror = () => manejarImagenAutomatica(preview, { ...p, id: f.elements.id.value, codParte: f.elements.codParte.value, imagen: imagenActual, imagenEliminada }) } const peso = esImagenDataUrl(imagenActual) ? " · " + formatoBytes(bytesDeDataUrl(imagenActual)) : ""; estado.textContent = visible ? (nombreImagen || "Fotografía actual") + peso : "Aún no hay fotografía seleccionada."; estadoChip(visible ? "Imagen preparada" : "Imagen seleccionada", visible ? "listo" : "") };
  const procesarArchivo = async archivoSeleccionado => { try { zona.classList.add("procesando"); estadoChip("Validando imagen…"); estado.textContent = "Leyendo archivo local…"; await Promise.resolve(); estadoChip("Optimizando fotografía…"); estado.textContent = "Optimizando fotografía…"; const optimizada = await optimizarImagenInventario(archivoSeleccionado); imagenActual = optimizada.dataUrl; imagenEliminada = false; nombreImagen = archivoSeleccionado.name; actualizarVista(); estado.textContent = nombreImagen + " · " + optimizada.ancho + " × " + optimizada.alto + " px · " + formatoBytes(optimizada.peso) + " · optimizada"; triggerClickSpark(zona, { color: "#22C55E", count: 6 }) } catch (error) { estado.textContent = error.message; estadoChip("Error al procesar", "error"); toast(error.message) } finally { zona.classList.remove("procesando"); archivo.value = "" } };
  const recalcular = () => { precioIt.value = (Number(precioSin.value || 0) * 1.07).toFixed(2) };
  precioSin.oninput = recalcular;
  archivo.onchange = () => procesarArchivo(archivo.files[0]);
  [contenido.querySelector("#seleccionarImagen"), contenido.querySelector("#cambiarImagen")].forEach(boton => boton.onclick = () => archivo.click());
  contenido.querySelector("#eliminarImagen").onclick = () => { imagenActual = ""; imagenEliminada = true; nombreImagen = ""; actualizarVista() };
  zona.onclick = () => archivo.click(); zona.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); archivo.click() } };
  ["dragenter", "dragover"].forEach(tipo => zona.addEventListener(tipo, e => { e.preventDefault(); zona.classList.add("arrastrando") }));
  ["dragleave", "drop"].forEach(tipo => zona.addEventListener(tipo, e => { e.preventDefault(); zona.classList.remove("arrastrando") }));
  zona.addEventListener("drop", e => procesarArchivo(e.dataTransfer.files[0]));
  contenido.querySelector("#buscarImagenLocal").onclick = () => { preview.hidden = false; vacio.hidden = true; preview.dataset.intento = "0"; preview.onerror = () => manejarImagenAutomatica(preview, { ...p, id: f.elements.id.value, codParte: f.elements.codParte.value, imagen: "", imagenEliminada: false }); manejarImagenAutomatica(preview, { ...p, id: f.elements.id.value, codParte: f.elements.codParte.value, imagen: "", imagenEliminada: false }) };
  actualizarVista();
  f.onsubmit = e => {
    e.preventDefault(); const d = new FormData(f), nuevo = { id: String(d.get("id")).trim(), codigoBarras: String(d.get("codigoBarras")).trim(), codParte: String(d.get("codParte")).trim(), nombre: String(d.get("nombre")).trim(), categoria: String(d.get("categoria")), descripcion: String(d.get("descripcion")), precioCosto: Number(d.get("precioCosto")), precioSinItbms: Number(d.get("precioSinItbms")), precioItbms: Number(d.get("precioItbms")), stock: Number(d.get("stock")), imagen: imagenActual, imagenEliminada, imagenNombre: nombreImagen };
    const items = inventario(), i = items.findIndex(x => x.id === nuevo.id), accion = i >= 0 ? "Producto actualizado" : "Producto añadido"; estadoChip("Guardando producto…"); if (i >= 0) items[i] = nuevo; else items.push(nuevo); if (!guardarInventarioSeguro(items)) { estadoChip("Error al guardar", "error"); return } guardarOfertaDesdeFormulario(nuevo.id, f); estadoChip("Imagen guardada correctamente", "listo"); triggerClickSpark(f.querySelector('[type="submit"]'), { color: "#22C55E" }); cerrarModal(); renderInventarioPagina(); toast(accion)
  };
  modal(existente ? "Actualizar producto" : "Añadir nuevo producto", contenido)
}
function exportarCsv() {
  const encabezado = ["id", "codigoBarras", "codParte", "nombre", "categoria", "descripcion", "precioCosto", "precioSinItbms", "precioItbms", "stock", "imagen"];
  const escaparCsv = v => '"' + String(v).replace(/"/g, '""') + '"';
  const csv = [encabezado.join(","), ...inventario().map(p => encabezado.map(k => escaparCsv(p[k])).join(","))].join("\n");
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  enlace.download = "inventario-marin.csv";
  enlace.click();
  URL.revokeObjectURL(enlace.href)
}
function exportarInventarioJson() { const enlace = document.createElement("a"), contenido = JSON.stringify({ version: 1, exportadoEn: new Date().toISOString(), inventario: inventario() }, null, 2); enlace.href = URL.createObjectURL(new Blob([contenido], { type: "application/json" })); enlace.download = "respaldo-inventario-marin.json"; enlace.click(); URL.revokeObjectURL(enlace.href); toast("Respaldo JSON generado") }
function importarCsv(evento) {
  const archivo = evento.target.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => {
    const lineas = String(lector.result).trim().split(/\r?\n/);
    const cabeceras = lineas.shift().split(",").map(x => x.replace(/^"|"$/g, ""));
    const items = inventario();
    lineas.forEach(linea => {
      const valores = linea.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map(x => x.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
      const p = Object.fromEntries(cabeceras.map((k, i) => [k, valores[i] || ""]));
      if (!p.id) return;
      ["precioCosto", "precioSinItbms", "precioItbms", "stock"].forEach(k => p[k] = Number(p[k]));
      const i = items.findIndex(x => x.id === p.id);
      if (i >= 0) items[i] = { ...items[i], ...p };
      else items.push(p)
    });
    guardar(CLAVE_INVENTARIO, items);
    renderInventarioPagina();
    toast("CSV importado")
  };
  lector.readAsText(archivo)
}
function renderUsuariosPagina() {
  const panel = q("#tabUsuarios");
  if (!panel || sesion()?.rol !== "admin") return;
  const filas = usuarios().map(u => '<tr><td>' + escapar(u.nombre) + '</td><td>' + escapar(u.email) + '</td><td>' + escapar(rolEtiqueta(u.rol)) + '</td><td>' + escapar(u.fechaRegistro || "Cuenta demo") + '</td><td><select data-user-role="' + escapar(u.email) + '"><option value="usuario">Cliente</option><option value="vendedor">Vendedor</option><option value="gerente">Gerente</option><option value="admin">Admin</option></select><input data-user-pass="' + escapar(u.email) + '" placeholder="Nueva contraseña"><button data-user-save="' + escapar(u.email) + '">Guardar</button><button data-user-remove="' + escapar(u.email) + '">Eliminar</button></td></tr>').join("");
  panel.innerHTML = '<form id="crearUsuarioPagina" class="form-usuario"><h3>Crear usuario</h3><input name="nombre" placeholder="Nombre" required><input name="email" type="email" placeholder="Correo" required><input name="password" placeholder="Contraseña" required><select name="rol"><option value="usuario">Cliente</option><option value="vendedor">Vendedor</option><option value="gerente">Gerente</option><option value="admin">Admin</option></select><button>Crear</button></form><div class="tabla-wrap"><table class="tabla-inventario"><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Registro</th><th>Acciones</th></tr></thead><tbody>' + filas + '</tbody></table></div>';
  panel.querySelectorAll("[data-user-role]").forEach(s => s.value = usuarios().find(u => u.email === s.dataset.userRole).rol);
  panel.querySelectorAll("[data-user-save]").forEach(b => b.onclick = () => {
    const datos = usuarios(), u = datos.find(x => x.email === b.dataset.userSave);
    u.rol = panel.querySelector('[data-user-role="' + CSS.escape(u.email) + '"]').value;
    const pass = panel.querySelector('[data-user-pass="' + CSS.escape(u.email) + '"]').value;
    if (pass) u.password = pass;
    guardar(CLAVE_USUARIOS, datos);
    actualizarInterfaz();
    toast("Usuario actualizado")
  });
  panel.querySelectorAll("[data-user-remove]").forEach(b => b.onclick = () => {
    if (b.dataset.userRemove === sesion().email) return toast("No puedes eliminar tu propia cuenta");
    if (confirm("¿Eliminar usuario?")) {
      guardar(CLAVE_USUARIOS, usuarios().filter(u => u.email !== b.dataset.userRemove));
      renderUsuariosPagina()
    }
  });
  q("#crearUsuarioPagina").onsubmit = e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget), email = String(d.get("email")).toLowerCase();
    if (usuarios().some(u => u.email === email)) return toast("Correo existente");
    const datos = usuarios();
    datos.push({ nombre: String(d.get("nombre")), email, password: String(d.get("password")), rol: String(d.get("rol")), fechaRegistro: new Intl.DateTimeFormat("es-PA", { dateStyle: "short" }).format(new Date()) });
    guardar(CLAVE_USUARIOS, datos);
    triggerClickSpark(e.currentTarget.querySelector("button"), { color: "#3159B8" });
    renderUsuariosPagina()
  }
}
document.addEventListener("DOMContentLoaded", iniciarPaginaInventario);
document.addEventListener("DOMContentLoaded", sincronizarRutasDeImagen);

/* Mantiene los controles internos del buscador aislados de los iconos del header. */
function decorarChipsCategorias() { const iconos = { "repuestos-refrigeradora": "fridge", "repuestos-estufa": "flame", "repuestos-lavadora": "washer", "repuestos-secadora": "washer", ferreteria: "tool", equipos: "home" }; document.querySelectorAll(".categorias-sugeridas [data-cat]").forEach(chip => { if (!chip.querySelector(".chip-icon")) chip.insertAdjacentHTML("afterbegin", iconoUI(iconos[chip.dataset.cat] || "menu", "chip-icon")) }) }
document.addEventListener("DOMContentLoaded", () => { const limpiar = q(".limpiar-busqueda"), panel = q("#sugerenciasBusqueda"); if (limpiar) { const restaurar = () => { if (limpiar.textContent !== "×") limpiar.textContent = "×" }; restaurar(); new MutationObserver(restaurar).observe(limpiar, { childList: true, subtree: true }) } if (panel) { const observar = new MutationObserver(decorarChipsCategorias); observar.observe(panel, { childList: true, subtree: true }); decorarChipsCategorias() } });

/* Inicio: columnas independientes para que el alto del menú no afecte los destacados. */
document.addEventListener("DOMContentLoaded", () => {
  const layout = document.querySelector(".store-layout .sidebar-categorias")?.closest(".store-layout"), sidebar = layout?.querySelector(".sidebar-categorias"), contenido = layout?.querySelector(".home-content");
  if (!layout || !sidebar || !contenido) return;
  sidebar.classList.add("store-sidebar"); contenido.classList.add("store-content");
  const marcas = document.querySelector(".marcas-reales");
  if (marcas && !marcas.closest(".sidebar-brands")) {
    const caja = document.createElement("section"), cabecera = document.createElement("header"), titulo = document.createElement("h2"), boton = marcas.querySelector("button");
    caja.className = "sidebar-brands";
    cabecera.className = "brands-header";
    titulo.textContent = "Nuestras marcas";
    if (boton) boton.classList.add("brands-play-pause");
    cabecera.append(titulo);
    if (boton) cabecera.append(boton);
    caja.append(cabecera, marcas);
    sidebar.append(caja);
  }
});

/* Política final: las ofertas se descuentan primero; el descuento de vendedor (0/5/10) se aplica después al subtotal ya ofertado. */
const mostrarReciboConDemostracion = mostrarRecibo;
mostrarRecibo = function (recibo) {
  mostrarReciboConDemostracion(recibo);
  if (!recibo.demostracion) return;
  const factura = q("#reciboOficial");
  if (!factura) return;
  factura.querySelector(".eyebrow").textContent = "FACTURA DE DEMOSTRACIÓN — SIN VALIDEZ FISCAL";
  factura.querySelector(".sello-pagado").textContent = "PAGO DE PRUEBA APROBADO";
};

/* La demostración local no transmite datos automáticamente. El botón de correo conserva la acción explícita del usuario. */
enviarReciboCorreo = function () {
  const estado = q("#estadoEnvioCorreo");
  if (estado) estado.textContent = "Correo no enviado automáticamente en modo demostración.";
};

/* Una aprobación local de Yappy es un pago confirmado dentro de la demostración. */
const ajustarEstadoReciboBaseDemo = ajustarEstadoRecibo;
ajustarEstadoRecibo = function (recibo) {
  return ajustarEstadoReciboBaseDemo(recibo?.demostracion && recibo.estado === "DEMO APPROVED" ? { ...recibo, estado: "COMPLETED" } : recibo);
};

/* Checkout en carrito.html: las etapas comparten el formulario, carritoMarin y la facturación existente. */
function iniciarCheckoutPorEtapas() {
  const pagina = q(".checkout-pagina"), formulario = q("#formularioCompra");
  if (!pagina || !formulario || pagina.dataset.checkoutListo) return;
  pagina.dataset.checkoutListo = "1";
  const entrega = formulario.elements.entrega, direccion = formulario.elements.direccion, metodo = formulario.elements.metodo;
  const retiro = formulario.querySelector(".retiro-sucursal"), campoDireccion = q("#campoDireccion"), resumen = q("#resumenCheckout"), stepper = pagina.querySelector(".checkout-stepper"), glider = stepper?.querySelector(".checkout-stepper-glider");
  let etapaActual = 1, maximaEtapa = 1;
  const movimientoReducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const actualizarGlider = () => {
    const activa = stepper?.querySelector("[data-paso].activo");
    if (!activa || !glider || !stepper) return;
    const base = stepper.getBoundingClientRect(), destino = activa.getBoundingClientRect();
    glider.style.width = destino.width + "px";
    glider.style.transform = "translateX(" + (destino.left - base.left) + "px)";
  };
  const actualizarStepper = numero => {
    pagina.querySelectorAll("[data-paso]").forEach(marca => {
      const n = Number(marca.dataset.paso), activa = n === numero, completada = n < numero;
      marca.classList.toggle("activo", activa);
      marca.classList.toggle("completado", completada);
      marca.disabled = n > maximaEtapa;
      marca.toggleAttribute("aria-current", activa);
      marca.setAttribute("aria-label", "Paso " + n + ": " + marca.querySelector("b")?.textContent + (completada ? ", completado" : activa ? ", actual" : ", pendiente"));
    });
    requestAnimationFrame(actualizarGlider);
  };
  const animarEtapa = (destino, anterior, avanzando) => {
    if (!destino || movimientoReducido() || !destino.animate) return;
    anterior?.animate([{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: "translateX(" + (avanzando ? "-16px" : "16px") + ")" }], { duration: 180, easing: "ease-out" });
    destino.animate([{ opacity: 0, transform: "translateX(" + (avanzando ? "24px" : "-24px") + ")" }, { opacity: 1, transform: "translateX(0)" }], { duration: 460, easing: "cubic-bezier(.22,.82,.25,1)" });
  };
  const ir = (paso, opciones = {}) => {
    const numero = Number(paso), anteriorNumero = etapaActual;
    if (numero < 1 || numero > 5 || (numero > maximaEtapa && !opciones.confirmado)) return;
    if (opciones.confirmado) maximaEtapa = 5; else maximaEtapa = Math.max(maximaEtapa, numero);
    const anterior = pagina.querySelector('[data-checkout-stage="' + anteriorNumero + '"]') || formulario.querySelector('[data-form-stage="' + anteriorNumero + '"]');
    pagina.querySelectorAll("[data-checkout-stage]").forEach(seccion => { const etapa = Number(seccion.dataset.checkoutStage); seccion.hidden = etapa === 2 ? numero < 2 || numero > 4 : etapa !== numero; });
    formulario.querySelectorAll("[data-form-stage]").forEach(seccion => seccion.hidden = Number(seccion.dataset.formStage) !== numero);
    const destino = pagina.querySelector('[data-checkout-stage="' + numero + '"]') || formulario.querySelector('[data-form-stage="' + numero + '"]');
    etapaActual = numero;
    actualizarStepper(numero);
    animarEtapa(destino, anterior, numero > anteriorNumero);
    document.dispatchEvent(new CustomEvent("checkoutstagechange", { detail: { etapa: numero, confirmado: Boolean(opciones.confirmado) } }));
    if (numero === 4) pintarResumen();
    if (numero > 1 && !opciones.sinDesplazamiento) pagina.scrollIntoView({ behavior: movimientoReducido() ? "auto" : "smooth", block: "start" });
  };
  const pintarResumen = () => {
    if (!resumen) return;
    const items = carrito(), datos = resumenVenta(items);
    resumen.innerHTML = '<strong>Resumen de compra</strong><dl><div><dt>Productos</dt><dd>' + items.reduce((total, item) => total + item.cantidad, 0) + '</dd></div><div><dt>Subtotal neto</dt><dd>' + dinero(datos.baseImponible) + '</dd></div>' + (datos.monto ? '<div><dt>Descuentos</dt><dd>-' + dinero(datos.monto) + '</dd></div>' : '') + '<div><dt>ITBMS incluido</dt><dd>' + dinero(datos.itbms) + '</dd></div><div class="total"><dt>Total</dt><dd>' + dinero(datos.total) + '</dd></div><div><dt>Entrega</dt><dd>' + escapar(entrega.value || "Pendiente") + '</dd></div><div><dt>Pago</dt><dd>' + escapar(metodo.value || "Pendiente") + '</dd></div></dl>';
  };
  const actualizarEntrega = () => {
    const esRetiro = entrega.value === "Retiro en sucursal La Chorrera";
    if (retiro) retiro.hidden = !esRetiro;
    if (campoDireccion) campoDireccion.hidden = esRetiro;
    if (direccion) { direccion.required = !esRetiro; if (esRetiro) direccion.value = ""; }
  };
  const validarEtapa = paso => {
    const seccion = formulario.querySelector('[data-form-stage="' + paso + '"]');
    const invalido = [...seccion.querySelectorAll("input, select, textarea")].find(campo => !campo.disabled && campo.required && !campo.checkValidity());
    if (invalido) { invalido.reportValidity(); return false; }
    return true;
  };
  const usuario = sesion();
  if (usuario) { if (!formulario.elements.nombre.value) formulario.elements.nombre.value = usuario.nombre || ""; if (!formulario.elements.correo.value) formulario.elements.correo.value = usuario.email || ""; }
  actualizarEntrega();
  entrega.addEventListener("change", actualizarEntrega);
  metodo.addEventListener("change", pintarResumen);
  pagina.querySelector("#continuarCompra").onclick = () => { if (!carrito().length) return toast("Agrega productos antes de continuar"); ir(2); };
  pagina.querySelectorAll("[data-checkout-back]").forEach(boton => boton.onclick = () => ir(boton.dataset.checkoutBack));
  pagina.querySelectorAll("[data-checkout-next]").forEach(boton => boton.onclick = () => { const actual = Number(boton.closest("[data-form-stage]").dataset.formStage); if (validarEtapa(actual)) ir(boton.dataset.checkoutNext); });
  stepper?.querySelectorAll("[data-paso]").forEach(boton => boton.addEventListener("click", () => ir(boton.dataset.paso)));
  document.addEventListener("checkoutconfirmed", () => ir(5, { confirmado: true }));
  window.addEventListener("resize", actualizarGlider, { passive: true });
  ir(1);
}
document.addEventListener("DOMContentLoaded", iniciarCheckoutPorEtapas);
document.addEventListener("DOMContentLoaded", () => q('.footer-main a[href="contacto.html#formularioCompra"]')?.setAttribute("href", "carrito.html#checkout"));

/* Seis medios de pago: las tarjetas son la interfaz del mismo select usado por el checkout y las facturas. */
instruccionesPago = function (metodo) {
  return ({ VISA: "Pago con VISA simulado; no se solicita información bancaria.", Mastercard: "Pago con Mastercard simulado; no se solicita información bancaria.", Yappy: "Yappy Comercial: +507 6421-1399 · Directorio Repuestos y Servicios Marín.", "Transferencia Bancaria": "Transferencia bancaria: pago pendiente de verificación con la referencia declarada.", PayPal: "Pago procesado y capturado mediante PayPal Sandbox.", "Pago Contra Entrega": "Orden confirmada. El pago se realizará al recibir o retirar el pedido." })[metodo] || "";
};
compra = function () {
  const form = q("#formularioCompra");
  if (!form) return;
  configurarCamposPago(form);
  form.onsubmit = evento => {
    evento.preventDefault();
    if (!form.reportValidity()) return;
    const datos = new FormData(form), metodo = String(datos.get("metodo"));
    if (!carrito().length) return toast("El carrito está vacío");
    if (metodo === "Yappy") return abrirYappyDemo(form, datos);
    if (metodo === "PayPal") return renderizarPayPal(form, datos);
    const estado = metodo === "Transferencia Bancaria" ? "PAGO PENDIENTE DE VERIFICACIÓN" : (metodo === "Pago Contra Entrega" ? "PEDIDO DEMO · PAGO CONTRA ENTREGA" : "DEMO APPROVED");
    finalizarCompraDemo(form, datos, metodo === "Pago Contra Entrega" ? numeroUnico("COD-DEMO") : "REF-" + String(datos.get("referencia") || numeroUnico("DEMO")), estado);
  };
};
function iniciarTarjetasPago() {
  const form = q("#formularioCompra"), selector = form?.elements.metodo;
  if (!form || !selector || form.dataset.tarjetasPago) return;
  form.dataset.tarjetasPago = "1";
  const tarjetas = [...form.querySelectorAll(".payment-card")], radios = tarjetas.map(tarjeta => tarjeta.querySelector("input[type=radio]"));
  let valorActual = selector.value;
  const pintar = (valor, animar) => {
    tarjetas.forEach(tarjeta => {
      const activa = tarjeta.querySelector("input").value === valor;
      tarjeta.classList.toggle("is-selected", activa);
      tarjeta.classList.remove("is-animating");
      if (activa && animar) { void tarjeta.offsetWidth; tarjeta.classList.add("is-animating"); tarjeta.addEventListener("animationend", () => tarjeta.classList.remove("is-animating"), { once: true }); }
    });
  };
  radios.forEach(radio => radio.addEventListener("change", () => {
    if (!radio.checked || radio.value === valorActual) return;
    valorActual = radio.value;
    selector.value = valorActual;
    selector.dispatchEvent(new Event("change", { bubbles: true }));
    pintar(valorActual, !matchMedia("(prefers-reduced-motion: reduce)").matches);
  }));
  selector.addEventListener("change", () => { if (selector.value !== valorActual) { valorActual = selector.value; const radio = radios.find(item => item.value === valorActual); if (radio) radio.checked = true; pintar(valorActual, false); } });
  pintar(valorActual, false);
}
document.addEventListener("DOMContentLoaded", iniciarTarjetasPago);

/* Skeleton Screen: espera eventos reales de recursos y evita mostrar carga en elementos ya disponibles. */
function iniciarSkeletonScreen() {
  const preparar = (contenedor, listo, observar, limite = 0) => {
    if (!contenedor || listo()) return;
    let terminado = false, umbral = setTimeout(() => { if (!terminado) { contenedor.classList.add("skeleton-cargando"); contenedor.setAttribute("aria-busy", "true"); } }, 150);
    const finalizar = error => { if (terminado) return; terminado = true; clearTimeout(umbral); contenedor.classList.remove("skeleton-cargando"); contenedor.classList.add("skeleton-listo"); contenedor.removeAttribute("aria-busy"); if (error) contenedor.dataset.skeletonError = "1"; };
    observar(finalizar);
    if (limite) setTimeout(() => finalizar(true), limite);
  };
  document.querySelectorAll(".recurso-con-esqueleto img").forEach(imagen => {
    const caja = imagen.closest(".recurso-con-esqueleto");
    preparar(caja, () => imagen.complete && imagen.naturalWidth > 0, finalizar => { imagen.addEventListener("load", () => finalizar(false), { once: true }); imagen.addEventListener("error", () => finalizar(true), { once: true }); });
  });
  document.querySelectorAll(".recurso-con-esqueleto iframe").forEach(mapa => {
    const caja = mapa.closest(".recurso-con-esqueleto");
    preparar(caja, () => false, finalizar => { mapa.addEventListener("load", () => finalizar(false), { once: true }); mapa.addEventListener("error", () => finalizar(true), { once: true }); }, 8000);
  });
  document.querySelectorAll(".imagen-producto img").forEach(imagen => {
    const caja = imagen.closest(".imagen-producto");
    if (!caja || (imagen.complete && imagen.naturalWidth > 0)) return;
    let terminado = false, umbral = setTimeout(() => { if (!terminado) { caja.classList.add("skeleton-cargando"); imagen.classList.add("skeleton-imagen-pendiente"); caja.setAttribute("aria-busy", "true"); } }, 150);
    const finalizar = () => { if (terminado) return; terminado = true; clearTimeout(umbral); caja.classList.remove("skeleton-cargando"); caja.removeAttribute("aria-busy"); imagen.classList.remove("skeleton-imagen-pendiente"); imagen.classList.add("skeleton-imagen-lista"); };
    imagen.addEventListener("load", finalizar, { once: true }); imagen.addEventListener("error", finalizar, { once: true });
  });
}
document.addEventListener("DOMContentLoaded", iniciarSkeletonScreen);

// Configuración de nieve
const snowfallConfig = { desktopParticles: 75, tabletParticles: 45, mobileParticles: 25, minSize: 1, maxSize: 3.5, minSpeed: 15, maxSpeed: 50, minOpacity: .25, maxOpacity: .85, windStrength: .35, timeZone: "America/Panama" };
function temporadaNieveActiva() {
  const partes = new Intl.DateTimeFormat("en-US", { timeZone: snowfallConfig.timeZone, month: "numeric", day: "numeric" }).formatToParts(new Date());
  const dato = tipo => Number(partes.find(parte => parte.type === tipo)?.value || 0), mes = dato("month"), dia = dato("day");
  return mes === 12 || (mes === 1 && dia <= 6);
}
function iniciarNieve() {
  const pagina = location.pathname.split("/").pop() || "index.html", comercial = ["index.html", "productos.html", "contacto.html", "carrito.html", ""].includes(pagina);
  if (!comercial || !temporadaNieveActiva() || matchMedia("(prefers-reduced-motion: reduce)").matches || q("#snowfall-canvas")) return;
  const acciones = q(".header-actions");
  if (!acciones) return;
  const canvas = document.createElement("canvas"), contexto = canvas.getContext("2d"), boton = document.createElement("button");
  canvas.id = "snowfall-canvas"; canvas.setAttribute("aria-hidden", "true"); canvas.tabIndex = -1;
  boton.type = "button"; boton.className = "boton-nieve";
  boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M7 4.7l1.2 2.1M15.8 17.2 17 19.3M4.7 17l2.1-1.2M17.2 7l2.1-1.2M17 17l-1.2-2.1M7 7 4.9 5.8"/></svg>';
  acciones.insertBefore(boton, q("#btnTemaMarin") || acciones.firstChild); document.body.append(canvas);
  let activo = localStorage.getItem("nieveMarin") !== "off", permitido = pagina !== "carrito.html" || !q('[data-checkout-stage="1"]')?.hidden, particulas = [], raf = 0, ultimo = 0, ancho = 0, alto = 0;
  const cantidad = () => innerWidth <= 520 ? snowfallConfig.mobileParticles : (innerWidth <= 900 ? snowfallConfig.tabletParticles : snowfallConfig.desktopParticles);
  const crear = (arriba = false) => ({ x: Math.random() * ancho, y: arriba ? -Math.random() * alto : -8, radio: snowfallConfig.minSize + Math.random() * (snowfallConfig.maxSize - snowfallConfig.minSize), velocidad: snowfallConfig.minSpeed + Math.random() * (snowfallConfig.maxSpeed - snowfallConfig.minSpeed), opacidad: snowfallConfig.minOpacity + Math.random() * (snowfallConfig.maxOpacity - snowfallConfig.minOpacity), deriva: (Math.random() - .5) * snowfallConfig.windStrength, fase: Math.random() * Math.PI * 2 });
  const ajustar = () => { const escala = Math.min(devicePixelRatio || 1, 1.5); ancho = innerWidth; alto = innerHeight; canvas.width = Math.round(ancho * escala); canvas.height = Math.round(alto * escala); canvas.style.width = ancho + "px"; canvas.style.height = alto + "px"; contexto.setTransform(escala, 0, 0, escala, 0, 0); particulas = Array.from({ length: cantidad() }, () => crear(true)); };
  const permitidoAnimar = () => activo && permitido && !document.hidden;
  const pintarBoton = () => { boton.setAttribute("aria-pressed", String(activo)); boton.setAttribute("aria-label", activo ? "Desactivar efecto de nieve" : "Activar efecto de nieve"); boton.title = boton.getAttribute("aria-label"); };
  const detener = () => { cancelAnimationFrame(raf); raf = 0; contexto.clearRect(0, 0, ancho, alto); canvas.hidden = true; };
  const dibujar = tiempo => { if (!permitidoAnimar()) return detener(); const delta = Math.min((tiempo - ultimo) / 1000 || 0, .05); ultimo = tiempo; contexto.clearRect(0, 0, ancho, alto); const oscuro = document.documentElement.dataset.tema === "oscuro"; particulas.forEach(particula => { particula.y += particula.velocidad * delta; particula.x += (particula.deriva + Math.sin(tiempo / 1200 + particula.fase) * .18) * particula.velocidad * delta; if (particula.y > alto + 8 || particula.x < -8 || particula.x > ancho + 8) Object.assign(particula, crear(false)); contexto.beginPath(); contexto.fillStyle = oscuro ? "rgba(218,241,255," + particula.opacidad + ")" : "rgba(185,208,220," + particula.opacidad + ")"; contexto.arc(particula.x, particula.y, particula.radio, 0, Math.PI * 2); contexto.fill(); }); raf = requestAnimationFrame(dibujar); };
  const actualizar = () => { pintarBoton(); if (permitidoAnimar()) { canvas.hidden = false; if (!raf) { ultimo = performance.now(); raf = requestAnimationFrame(dibujar); } } else detener(); };
  boton.onclick = () => { activo = !activo; localStorage.setItem("nieveMarin", activo ? "on" : "off"); actualizar(); };
  document.addEventListener("checkoutstagechange", evento => { permitido = pagina !== "carrito.html" || evento.detail.etapa === 1; actualizar(); });
  document.addEventListener("visibilitychange", actualizar); window.addEventListener("resize", () => { ajustar(); actualizar(); }, { passive: true });
  ajustar(); actualizar();
}
document.addEventListener("DOMContentLoaded", iniciarNieve);

/* La confirmación aparece como última etapa y el retiro ofrece la ubicación solo tras revisar la factura. */
const finalizarCompraDemoCheckout = finalizarCompraDemo;
finalizarCompraDemo = function (formulario, datos, transaccionId, estado) {
  finalizarCompraDemoCheckout(formulario, datos, transaccionId, estado);
  if (q("#reciboOficial")) { q(".checkout-pagina")?.querySelectorAll("[data-checkout-stage]").forEach(seccion => seccion.hidden = Number(seccion.dataset.checkoutStage) !== 5); document.dispatchEvent(new CustomEvent("checkoutconfirmed")); }
};
const finalizarCompraCheckout = finalizarCompra;
finalizarCompra = function (formulario, datos, transaccionId, estado) {
  finalizarCompraCheckout(formulario, datos, transaccionId, estado);
  if (q("#reciboOficial")) { q(".checkout-pagina")?.querySelectorAll("[data-checkout-stage]").forEach(seccion => seccion.hidden = Number(seccion.dataset.checkoutStage) !== 5); document.dispatchEvent(new CustomEvent("checkoutconfirmed")); }
};
const mostrarReciboCheckout = mostrarRecibo;
mostrarRecibo = function (recibo) {
  mostrarReciboCheckout(recibo);
  const factura = q("#reciboOficial");
  if (!factura) return;
  if (recibo.demostracion) {
    const aprobado = recibo.estado === "DEMO APPROVED", sello = factura.querySelector(".sello-pagado"), encabezado = factura.querySelector(".eyebrow");
    if (encabezado) encabezado.textContent = aprobado ? "FACTURA DE DEMOSTRACIÓN — SIN VALIDEZ FISCAL" : "COMPROBANTE DE PEDIDO — SIN VALIDEZ FISCAL";
    if (sello) { sello.textContent = aprobado ? "PAGO SIMULADO APROBADO" : "PAGO PENDIENTE DE VERIFICACIÓN"; sello.classList.toggle("pedido-pendiente", !aprobado); }
  }
  if (recibo.cliente?.entrega !== "Retiro en sucursal La Chorrera" || factura.querySelector(".finalizar-retiro")) return;
  const bloque = document.createElement("aside");
  bloque.className = "finalizar-retiro";
  bloque.innerHTML = '<p>Gracias por tu compra. Tu pedido fue registrado para retiro en nuestra sucursal de La Chorrera. Consulta nuestra ubicación y horario de atención para coordinar el retiro.</p><a class="boton" href="contacto.html#ubicacion">Finalizar y ver ubicación del local</a>';
  factura.append(bloque);
};

/* Modal administrativo: una sola cabecera y datos derivados de usuariosMarin. */
function abrirGestionUsuarios() { if (!esRol("admin")) return pedirAcceso(); const contenido = document.createElement("div"); contenido.className = "gestion-usuarios"; const pintar = () => { const datos = usuarios(), conteos = ["admin", "gerente", "vendedor", "usuario"].map(rol => [rol, datos.filter(u => u.rol === rol).length]); const filas = datos.map(u => '<tr><td><strong>' + escapar(u.nombre) + '</strong><small>' + escapar(u.email) + '</small></td><td><span class="rol-chip rol-' + escapar(u.rol) + '">' + escapar(rolEtiqueta(u.rol)) + '</span></td><td><select aria-label="Rol de ' + escapar(u.nombre) + '" data-rol="' + escapar(u.email) + '"><option value="usuario">Cliente</option><option value="vendedor">Vendedor</option><option value="gerente">Gerente</option><option value="admin">Admin</option></select></td><td><button type="button" data-user-del="' + escapar(u.email) + '">Eliminar</button></td></tr>').join(""); contenido.innerHTML = '<p class="gestion-descripcion">Administra las cuentas, roles y accesos del sistema.</p><div class="gestion-kpis"><strong>' + datos.length + '<small>Usuarios</small></strong>' + conteos.map(([rol, cantidad]) => '<span>' + cantidad + ' ' + escapar(rolEtiqueta(rol)) + '</span>').join("") + '</div><form id="crearUsuario" class="form-usuario"><label>Nombre<input name="nombre" required></label><label>Correo<input name="email" type="email" required></label><label>Contraseña<input name="password" type="password" minlength="6" required></label><label>Rol<select name="rol"><option value="usuario">Cliente</option><option value="vendedor">Vendedor</option><option value="gerente">Gerente</option><option value="admin">Admin</option></select></label><button>Crear usuario</button></form><div class="tabla-wrap"><table class="tabla-inventario tabla-usuarios"><thead><tr><th>Usuario</th><th>Rol actual</th><th>Cambiar rol</th><th>Acción</th></tr></thead><tbody>' + filas + '</tbody></table></div>'; contenido.querySelectorAll("[data-rol]").forEach(s => { s.value = datos.find(u => u.email === s.dataset.rol).rol; s.onchange = () => { const lista = usuarios(); lista.find(u => u.email === s.dataset.rol).rol = s.value; guardar(CLAVE_USUARIOS, lista); actualizarInterfaz(); pintar(); toast("Rol actualizado") } }); contenido.querySelectorAll("[data-user-del]").forEach(b => b.onclick = () => { if (b.dataset.userDel === sesion().email) return toast("No puedes eliminar tu propia cuenta"); if (confirm("¿Eliminar usuario?")) { guardar(CLAVE_USUARIOS, usuarios().filter(u => u.email !== b.dataset.userDel)); pintar() } }); contenido.querySelector("#crearUsuario").onsubmit = e => { e.preventDefault(); const formulario = new FormData(e.currentTarget), email = String(formulario.get("email")).toLowerCase().trim(); if (usuarios().some(u => u.email === email)) return toast("Correo ya existente"); const lista = usuarios(); lista.push({ nombre: String(formulario.get("nombre")).trim(), email, password: String(formulario.get("password")), rol: String(formulario.get("rol")), fechaRegistro: new Intl.DateTimeFormat("es-PA", { dateStyle: "short" }).format(new Date()) }); guardar(CLAVE_USUARIOS, lista); triggerClickSpark(e.currentTarget.querySelector("button"), { color: "#22C55E" }); pintar(); toast("Usuario creado") } }; pintar(); modal("Gestión de usuarios", contenido) }

/* Encabezado comercial: Cuenta y listas concentra los accesos ya existentes. */
function abrirMenuCuentaListas(usuario, cuenta) {
  const previo = q("#menuUsuarioMarin");
  if (previo) { cerrarMenuUsuario(); return; }
  const menu = document.createElement("div");
  menu.id = "menuUsuarioMarin";
  menu.className = "menu-usuario menu-cuenta-listas";
  menu.setAttribute("role", "menu");
  const crear = (seccion, icono, texto, accion, peligro = false) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.setAttribute("role", "menuitem");
    if (peligro) boton.className = "menu-salir";
    boton.innerHTML = iconoAccion(icono) + "<span>" + texto + "</span>";
    boton.onclick = () => { cerrarMenuUsuario(); accion(); };
    seccion.append(boton);
  };
  const cuentaSeccion = document.createElement("section"), listasSeccion = document.createElement("section");
  cuentaSeccion.innerHTML = "<h3>Mi cuenta</h3>";
  listasSeccion.innerHTML = "<h3>Mis listas</h3>";
  if (usuario) {
    const identidad = document.createElement("p");
    identidad.className = "menu-cuenta-identidad";
    identidad.innerHTML = "<strong>" + escapar(usuario.nombre) + "</strong><small>" + escapar(rolEtiqueta(usuario.rol)) + "</small>";
    cuentaSeccion.append(identidad);
    if (["admin", "gerente"].includes(usuario.rol)) crear(cuentaSeccion, "box", "Gestión de inventario", () => location.href = "inventario.html");
    crear(cuentaSeccion, "logout", "Cerrar sesión", cerrarSesion, true);
    crear(listasSeccion, "heart", "Mis favoritos", () => perfil("favoritos"));
    crear(listasSeccion, "bookmark", "Lista de deseos", () => perfil("deseos"));
  } else {
    crear(cuentaSeccion, "user", "Iniciar sesión", () => location.href = "cuenta.html");
    crear(cuentaSeccion, "user", "Registrarse", () => location.href = "cuenta.html?vista=registro");
    crear(listasSeccion, "heart", "Mis favoritos", () => location.href = "cuenta.html");
    crear(listasSeccion, "bookmark", "Lista de deseos", () => location.href = "cuenta.html");
  }
  menu.append(cuentaSeccion, listasSeccion);
  cuenta.append(menu);
  q("#btnPerfilUsuario")?.setAttribute("aria-expanded", "true");
  menu.__fuera = evento => { if (!cuenta.contains(evento.target)) cerrarMenuUsuario(); };
  menu.__teclado = evento => { if (evento.key === "Escape") { cerrarMenuUsuario(); q("#btnPerfilUsuario")?.focus(); } };
  document.addEventListener("pointerdown", menu.__fuera);
  document.addEventListener("keydown", menu.__teclado);
}
function organizarEncabezadoComercial() {
  const acciones = q(".header-actions"), boton = q("#btnPerfilUsuario"), carritoEnlace = q(".cart-pill");
  if (!acciones || !boton || !carritoEnlace) return;
  document.querySelectorAll('.header-actions a[href*="favoritos"]').forEach(enlace => enlace.remove());
  document.querySelectorAll(".main-nav .admin-link").forEach(enlace => enlace.remove());
  let cuenta = boton.closest(".account-control");
  if (!cuenta) { cuenta = document.createElement("div"); cuenta.className = "account-control"; boton.before(cuenta); cuenta.append(boton); }
  let inventarioEnlace = q("#accesoInventarioHeader");
  if (!inventarioEnlace) {
    inventarioEnlace = document.createElement("a");
    inventarioEnlace.id = "accesoInventarioHeader";
    inventarioEnlace.className = "header-inventario";
    inventarioEnlace.href = "inventario.html";
    inventarioEnlace.innerHTML = '<img src="imagenes/iconos/inventario.webp" alt="" aria-hidden="true"><span><small>Gestión de</small><strong>Inventario</strong></span>';
    carritoEnlace.before(inventarioEnlace);
  }
  const usuario = sesion(), permitido = esRol("admin", "gerente"), saludo = usuario?.nombre || (usuario?.rol === "admin" ? "Administrador" : "inicia sesión");
  boton.className = "cuenta-listas-disparador";
  boton.innerHTML = '<span class="cuenta-listas-texto"><small>Hola, ' + escapar(saludo) + '</small><strong>Cuenta y listas</strong></span><span class="cuenta-flecha" aria-hidden="true">⌄</span>';
  boton.setAttribute("aria-haspopup", "menu");
  boton.setAttribute("aria-expanded", "false");
  boton.onclick = () => abrirMenuCuentaListas(usuario, cuenta);
  inventarioEnlace.hidden = !permitido;
}
const actualizarInterfazAntesDeCuentaListas = actualizarInterfaz;
actualizarInterfaz = function () {
  actualizarInterfazAntesDeCuentaListas();
  organizarEncabezadoComercial();
};
document.addEventListener("DOMContentLoaded", () => {
  organizarEncabezadoComercial();
  document.addEventListener("click", evento => {
    const sugerencia = evento.target.closest(".sugerencia-producto");
    if (!sugerencia) return;
    const p = inventario().find(item => sugerencia.textContent.includes(item.nombre));
    if (!p) return;
    evento.preventDefault();
    evento.stopImmediatePropagation();
    abrirQuickView(p.id, sugerencia);
  }, true);
});


