# CURIMON: ritmo de progresión y coste de colección

Comprueba los escenarios con `node scripts/economy-scenarios.mjs`. Son simulaciones de sensibilidad reproducibles, **no una estimación del tiempo real necesario**.

## Modelo

- Una criatura activa y 15 semillas por perfil; se muestra la mediana de días de juego, sin asignar días de calendario.
- 20 segundos por pregunta; presupuesto de 10, 15 o 20 minutos y acierto supuesto del 70 %, 80 % o 90 %, respectivamente.
- Usa el desgaste y umbral de necesidades, precios, premios de nivel, curva de XP y mínimos de las puertas del juego. Prioriza el cuidado básico y reserva dos minutos para un minijuego algunos días.
- Omite la incubación, regalos, dominio, retos, combates, expediciones y el efecto de muchas misiones. El requisito de materias y conceptos distintos de las puertas tampoco se simula. No extrapolar estos resultados a todo el juego.

| Minutos / acierto | Nivel 10 | Nivel 20 | Nivel 40 | Nivel 60 | Nivel 80 | Nivel 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 min / 70 % | 4 | 20 | 118 | 416 | 1.519 | 5.423 |
| 15 min / 80 % | 2 | 8 | 47 | 162 | 588 | 2.084 |
| 20 min / 90 % | 1 | 5 | 27 | 94 | 338 | 1.193 |

## Precios y recompensas

| Rango de huevo | Precio | Especies | Desbloqueo del rango |
| --- | ---: | ---: | --- |
| Común | 80 | 30 | Inicio (primer huevo gratis) |
| Raro | 180 | 20 | Nivel 20 |
| Épico | 420 | 5 | Nivel 40 |
| Legendario | 850 | 5 | Nivel 80 |

Las 59 especies de pago cuestan **12.270 monedas** en total. Los hitos de nivel 10, 20, 40, 80 y 100 aportan **35, 65, 140, 260 y 450** respectivamente: **950** entre todos (menos del 8 % del coste). No se vuelven a abonar los hitos ya cobrados; los saldos, objetos y colores existentes se conservan.

- El saldo habitualmente viene de jugar: 1/2/4 por pregunta elegible, 3 por minijuego premiado, 5 por prueba de dominio, 5 por nivel nuevo, 5–85 por primera finalización de expedición y 10/2/0 por resultado normal de duelo. Se conserva la compensación proporcional por abandono rival. La arena y los objetivos académicos modestos se mantienen; se reducen las misiones generales acumulativas más altas (tope de 100).
- Ropa y decoración vuelven a sus precios base (**15–80**); los cinco colores originales siguen gratis por nivel y pueden comprarse cuatro colores alternativos por 20–45 monedas (compra única, solo estética). Cuidados de tienda a 3/6/12; los cuidados jugando no requieren compra.
- Para 15 minutos y 80 % de acierto, el escenario conservador produce unas 64 monedas brutas por día activo de media a lo largo de la progresión, antes de gastos. Es una media de todo el recorrido, no el saldo de un día concreto ni una promesa de ritmo. En una prueba de financiación se puede comprar toda la colección aun modelando solo 1 moneda de actividad por 50 XP, verificando los costes, los premios únicos y la conservación del inventario y saldo tras recargar.

## Qué probar después

No se cambia la curva ni se revalúa XP ya ganada. Primero conviene contrastar un lote de sesiones completas y voluntarias, incluyendo caminos distintos (aprendizaje, retos, expediciones y arena). Medir minutos de cuidado, XP efectiva por minuto y tiempo hasta puertas. Solo si se confirma una etapa desproporcionada, simular ajustes focalizados de XP tardía y probar una migración que conserve nivel, avance porcentual y puertas ya superadas.

## Revisión pedagógica y visual de este lote

Se contextualizan tres enunciados coincidentes de Filosofía de 1.º de Bachillerato (premisa, velo de ignorancia y juicio estético), manteniendo sus IDs e índices correctos. No equivale a certificar toda la biblioteca. Las formas visuales avanzadas incorporan placas por familia a nivel 61, filigrana a 81 y ornamentos a 100; las formas hasta nivel 60 se han comparado sin cambios.
