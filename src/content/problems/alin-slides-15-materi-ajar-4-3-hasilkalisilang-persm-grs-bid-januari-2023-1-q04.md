---
id: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Silang, Persamaan Garis dan Bidang (Materi Ajar 4_3, Januari 2023)"
paper_slug: "alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1"
question_number: 4
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-15-materi-ajar-4-3-hasilkalisilang-persm-grs-bid-januari-2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/15_Materi Ajar 4_3 hasilKaliSilang, persm grs bid Januari 2023 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise (Latihan 5) from the Persamaan Garis slides. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
  - "The slide writes the slope as (x2 - x1)/(y2 - y1); the correct formula is (y2 - y1)/(x2 - x1). With these points both quotients equal 1, so the printed line y - x + 1 = 0 is still correct."
---

## Problem

Tentukan persamaan garis $g$ yang melalui $T_1(2, 1)$ dan $T_2(6, 5)$.

## Hint

Compute the slope from the two points, then substitute one point into the point-slope form $y - y_1 = m(x - x_1)$.

## Solution

The slope of $g$ is
$$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{5 - 1}{6 - 2} = \frac{4}{4} = 1.$$
Using $T_1(2,1)$,
$$y - 1 = 1\,(x - 2),$$
so
$$y = x - 1 \qquad \text{or} \qquad y - x + 1 = 0.$$

Check with $T_2$: $5 - 6 + 1 = 0$, so both points satisfy the equation.
