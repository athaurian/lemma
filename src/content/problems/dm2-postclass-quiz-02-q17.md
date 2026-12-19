---
id: "dm2-postclass-quiz-02-q17"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Z (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-z"
question_number: 5
question_label: "5Z"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Dengan menerapkan algoritma Euclidean, hitunglah $\mathrm{FPB}(351, 102)$

## Hint

Replace the pair $(m, n)$ by $(n, m \bmod n)$ until a remainder is zero. The last nonzero remainder is the gcd.

## Solution

$$351 = 3 \cdot 102 + 45$$

$$102 = 2 \cdot 45 + 12$$

$$45 = 3 \cdot 12 + 9$$

$$12 = 1 \cdot 9 + 3$$

$$9 = 3 \cdot 3 + 0$$

The last nonzero remainder is $3$, so $\mathrm{FPB}(351, 102) = 3$. In the source's chained form, $\mathrm{FPB}(351, 102) = \mathrm{FPB}(102, 45) = \mathrm{FPB}(45, 12) = \mathrm{FPB}(12, 9) = \mathrm{FPB}(9, 3) = 3$. (Python: math.gcd(351, 102) gives 3.)

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

- $351 = 3 \cdot 102 + 45$.
- $102 = 2 \cdot 45 + 12$.
- $45 = 3 \cdot 12 + 9$.
- $12 = 1 \cdot 9 + 3$.
- $9 = 3 \cdot 3 + 0$.
- Jadi, $\mathrm{FPB}(351, 102) = \mathrm{FPB}(102, 45) = \mathrm{FPB}(45, 12) = \mathrm{FPB}(12, 9) = \mathrm{FPB}(9, 3) = 3$.
