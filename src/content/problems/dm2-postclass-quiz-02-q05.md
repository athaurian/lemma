---
id: "dm2-postclass-quiz-02-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe X (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-x"
question_number: 5
question_label: "5X"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Dengan menerapkan algoritma Euclidean, hitunglah $\mathrm{FPB}(344, 100)$

## Hint

Replace the pair $(m, n)$ by $(n, m \bmod n)$ until a remainder is zero. The last nonzero remainder is the gcd.

## Solution

$$344 = 3 \cdot 100 + 44$$

$$100 = 2 \cdot 44 + 12$$

$$44 = 3 \cdot 12 + 8$$

$$12 = 1 \cdot 8 + 4$$

$$8 = 2 \cdot 4 + 0$$

The last nonzero remainder is $4$, so $\mathrm{FPB}(344, 100) = 4$. In the source's chained form, $\mathrm{FPB}(344, 100) = \mathrm{FPB}(100, 44) = \mathrm{FPB}(44, 12) = \mathrm{FPB}(12, 8) = \mathrm{FPB}(8, 4) = 4$. (Python: math.gcd(344, 100) gives 4.)

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

- $344 = 3 \cdot 100 + 44$.
- $100 = 2 \cdot 44 + 12$.
- $44 = 3 \cdot 12 + 8$.
- $12 = 1 \cdot 8 + 4$.
- $8 = 2 \cdot 4 + 0$.
- Jadi, $\mathrm{FPB}(344, 100) = \mathrm{FPB}(100, 44) = \mathrm{FPB}(44, 12) = \mathrm{FPB}(12, 8) = \mathrm{FPB}(8, 4) = 4$.
