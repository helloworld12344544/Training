# Stoppani 2010 — аудит повторов в таблицах сплит-программ

Дата проверки: 2026-11-28  
Источник: русское издание «Мышцы и сила. Большая энциклопедия», таблицы 5.1–5.9, с. 48–58.  
Реестр: `apps/mobile/src/content/stoppani-split-table-exercises.ts`.

## Итог инвентаризации

- Структурированных строк: **273**.
- Уникальных названий после нормализации регистра, кавычек и пробелов: **123**.
- Групп названий, встречающихся более одного раза: **59**.
- Строк, входящих в эти повторяющиеся группы: **209**.
- Неоднозначные/неполные значения полей: **10 строк**.

Повтор названия между разными таблицами сам по себе не является дублем записи программы. Каждая строка содержит контекст сплита, тренировочного дня, мышечной группы, подходов, повторений и страницы. Эти строки должны оставаться отдельными предписаниями.

## Подтверждённая политика

1. Не удалять повторяющиеся строки из таблиц 5.1–5.9.
2. В будущем связывать одинаковые упражнения с одной карточкой упражнения только после проверки оборудования, хвата, положения тела, стороны выполнения и варианта движения.
3. Хранить параметры подходов/повторений и источник на уровне строки программы, а не карточки упражнения.
4. Повторяющиеся строки внутри одной таблицы тоже сохранять, если они реально напечатаны в источнике.
5. Не превращать похожие названия в один canonical ID автоматически.

## Примеры частых повторов

- «Подъём на носки в положении сидя» — 10 вхождений.
- «Жим штанги над головой» — 7.
- «Жим ногами» — 7.
- «Сгибание рук со штангой» — 6.
- «Разгибание ног» — 6.
- «Сгибание ног лёжа» — 6.
- «Разведение гантелей на наклонной скамье» — 6.
- «Приседание» — 5.
- «Трицепсовый жим вниз» — 5.
- «Тяга штанги к животу» — 5.

Эти частоты — частоты строк в таблицах, а не количество уникальных техник или карточек.

## Неразрешённые поля

- Таблица 5.6, с. 54: повторения для «Подъём на носки в положении стоя» неразборчивы на скане.
- Таблица 5.7, с. 55: повторения для «Сгибание запястий со штангой обратным хватом» неразборчивы на скане.
- Таблица 5.8, с. 57: в восьми строках напечатанная ячейка подходов пустая; значения сохранены как `null`, без переноса соседнего значения.

## Проверка страниц

- Таблица 5.1 — с. 48: изображение страницы проверено; 8 строк.
- Таблица 5.2 — с. 49: изображение страницы проверено ранее; 25 строк.
- Таблица 5.3 — с. 50: изображение страницы проверено; 36 строк.
- Таблица 5.4 — с. 51: изображение страницы проверено; 36 строк.
- Таблица 5.5 — с. 53: изображение страницы проверено; 25 строк.
- Таблица 5.6 — с. 54: изображение страницы проверено; 32 строки.
- Таблица 5.7 — с. 55: изображение страницы проверено; 32 строки.
- Таблица 5.8 — с. 57: изображение страницы проверено; 42 строки.
- Таблица 5.9 — с. 58: изображение страницы проверено; 37 строк.

## Ограничения

Это аудит структуры и повторов, не независимая экспертная проверка техники упражнений, биомеханики или тренировочной эффективности. Строки таблиц остаются `draft`. Кандидаты на объединение в карточки не утверждены автоматически.


## Linkage to canonical exercise cards — conservative first pass

A separate registry, `apps/mobile/src/content/stoppani-split-exercise-links.ts`, now links each of the 273 source program rows to an existing exercise card where the evidence is sufficient:

- **121** rows: unique exact normalized-name match to one existing catalogue card.
- **3** rows: reused an explicit mapping already present in the reviewed calf-exercise deduplication map.
- **149** rows: left with `canonicalExerciseId: null` and `needs_manual_review`.

Exact title equality is only a catalogue linkage signal; it is not a claim that the technique, equipment or biomechanics have been independently verified. No fuzzy matching was used. No source program rows or exercise cards were deleted, merged or rewritten. Repeated program rows each retain their own `rowId`, session, source page and prescription values.

## Manual review queue

The unresolved links are inventoried by frequency and source table/page in `docs/content-audit/stoppani-2010-split-exercise-link-review-queue.md`. The queue contains 149 rows across 74 distinct labels. It is a review aid only; it does not approve candidate canonical links or change any unresolved row.

### First manual link review

The first 23 unresolved rows across three frequent labels were checked against the original catalogue pages: seated calf raises (10), barbell overhead press (7), and lying leg curls (6). The catalogue shows multiple equipment/posture variants for each generic table label, so all 23 remain unlinked rather than being assigned a guessed canonical ID. Details and source-page evidence are recorded in `stoppani-2010-split-exercise-link-review-queue.md`.

### Second manual link review

A further 25 unresolved rows across five labels were checked against the original exercise catalogue (pp. 266–270, 314–325, 328–340, 348–352): barbell curls (6), squats (5), lying triceps extensions (5), triceps pushdowns (5), and dumbbell overhead presses (4). Each generic split-table label covers multiple catalogue variants, so none was assigned a guessed canonical ID. Detailed variants and row IDs are recorded in `stoppani-2010-split-exercise-link-review-queue.md`.

### Third manual link review

Three specific biceps-program rows were linked to matching catalogue cards after checking the source wording and catalogue entries: one incline-bench curl row (catalogue p. 331) and two seated hammer-curl rows (catalogue p. 339). A distinct prone-on-incline-bench curl row remains unlinked because its body position differs. The registry records these as `confirmed_existing_mapping`; details and row IDs are in the review queue.

### Fourth manual link review

Four specific chest/back/shoulder rows were linked after matching equipment and unilateral execution against catalogue entries: Smith-machine flat bench press (1 row), one-arm dumbbell row (2 rows), and one-arm cable lateral raise (1 row). Similar but underspecified grip, bench-angle, and machine variants remain unlinked. Details are in the manual review queue.


### Fifth manual link review

Four further program rows were linked after checking the catalogue variants: three bent-over dumbbell lateral-raise rows map to the general bent-over dumbbell raise card (p. 279), and one chest pec-deck row maps to the machine chest fly card (p. 260). Reverse pec-deck raises were deliberately kept separate from chest fly. Other generic bench-angle, overhead-press, cable-fly and lateral-raise labels remain unlinked where the table does not specify the catalogue variant. Total confirmed links: 135 of 273; 138 remain unlinked. See the review queue for row IDs and decisions.


### Sixth manual link review

Five back-exercise rows were linked after checking the original catalogue text: one bilateral Smith-machine bent-over row (p. 286) and four wide-grip lat pulldown rows (p. 294; the source describes an overhand grip wider than shoulder width). Narrow-grip pulldown rows remain unlinked because the source mentions a narrower-grip option but does not give it a separate catalogue card. The wide-grip seated cable row also remains unlinked because the catalogue card does not specify grip width. Total confirmed links: 140 of 273; 133 remain unlinked. Details and row IDs are in the review queue.
