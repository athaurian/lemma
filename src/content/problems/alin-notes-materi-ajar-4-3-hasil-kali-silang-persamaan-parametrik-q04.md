---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 4
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 16)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed slope formula is m = (x2 - x1)/(y2 - y1), which swaps the increments. Both increments are 4 here, so the printed value m = 1 is correct."
---

## Problem

Latihan 5

Tentukan persamaan garis $g$ yang melalui $T_1(2, 1)$ dan $T_2(6, 5)$.

## Hint

Compute the slope from the two points with $m = \frac{y_2 - y_1}{x_2 - x_1}$, then use $y - y_1 = m(x - x_1)$.

## Solution

$$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{5 - 1}{6 - 2} = \frac{4}{4} = 1.$$

Using $T_1(2, 1)$:

$$y - 1 = 1(x - 2) \implies y = x - 1 \implies y - x + 1 = 0.$$

Check with $T_2(6, 5)$: $5 - 6 + 1 = 0$.
