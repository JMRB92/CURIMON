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

Comprar las 59 especies restantes tras el primer huevo común gratis cuesta **114.500 monedas** a los precios actuales. Los hitos de nivel suman **120.000**, sin contar otras fuentes ni compras opcionales. No hay un déficit de monedas al completar la progresión; el desbloqueo por nivel, especialmente en las etapas altas, representa el mayor cuello de botella de estos escenarios.

## Qué probar después

No se cambia la curva ni se revalúa XP ya ganada. Primero conviene contrastar un lote de sesiones completas y voluntarias, incluyendo caminos distintos (aprendizaje, retos, expediciones y arena). Medir minutos de cuidado, XP efectiva por minuto y tiempo hasta puertas. Solo si se confirma una etapa desproporcionada, simular ajustes focalizados de XP tardía y probar una migración que conserve nivel, avance porcentual y puertas ya superadas. No modificar precios ni premios de colección por estos resultados solos.

## Revisión pedagógica y visual de este lote

Se contextualizan tres enunciados coincidentes de Filosofía de 1.º de Bachillerato (premisa, velo de ignorancia y juicio estético), manteniendo sus IDs e índices correctos. No equivale a certificar toda la biblioteca. Las formas visuales avanzadas incorporan placas por familia a nivel 61, filigrana a 81 y ornamentos a 100; las formas hasta nivel 60 se han comparado sin cambios.
