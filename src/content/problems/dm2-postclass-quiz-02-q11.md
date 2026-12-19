---
id: "dm2-postclass-quiz-02-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Y (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-y"
question_number: 5
question_label: "5Y"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
  - "The Y sheet's header prints 'Tipe Soal: X' on every page (template typo); the variant is filed as Y from its filename and its distinct problem values."
---
## Problem

Dengan menerapkan algoritma Euclidean, hitunglah $\mathrm{FPB}(455, 95)$

## Hint

Replace the pair $(m, n)$ by $(n, m \bmod n)$ until a remainder is zero. The last nonzero remainder is the gcd.

## Solution

$$455 = 4 \cdot 95 + 75$$

$$95 = 1 \cdot 75 + 20$$

$$75 = 3 \cdot 20 + 15$$

$$20 = 1 \cdot 15 + 5$$

$$15 = 3 \cdot 5 + 0$$

The last nonzero remainder is $5$, so $\mathrm{FPB}(455, 95) = 5$. In the source's chained form, $\mathrm{FPB}(455, 95) = \mathrm{FPB}(95, 75) = \mathrm{FPB}(75, 20) = \mathrm{FPB}(20, 15) = \mathrm{FPB}(15, 5) = 5$. (Python: math.gcd(455, 95) gives 5.)

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

- $455 = 4 \cdot 95 + 75$.
- $95 = 1 \cdot 75 + 20$.
- $75 = 3 \cdot 20 + 15$.
- $20 = 1 \cdot 15 + 5$.
- $15 = 3 \cdot 5 + 0$.
- Jadi, $\mathrm{FPB}(455, 95) = \mathrm{FPB}(95, 75) = \mathrm{FPB}(75, 20) = \mathrm{FPB}(20, 15) = \mathrm{FPB}(15, 5) = 5$.
