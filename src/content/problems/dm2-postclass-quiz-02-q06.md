---
id: "dm2-postclass-quiz-02-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe X (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-x"
question_number: 6
question_label: "6X"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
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

Temukan solusi pasangan bilangan bulat $a$ dan $b$ yang memenuhi persamaan

$$91 \cdot a + 22 \cdot b = 5$$

## Hint

Run the Euclidean algorithm on $91$ and $22$, back-substitute to write $\gcd(91,22) = 1$ as a linear combination, then multiply by $5$.

## Solution

The Euclidean algorithm gives

$$91 = 4 \cdot 22 + 3, \qquad 22 = 7 \cdot 3 + 1, \qquad 3 = 3 \cdot 1 + 0,$$

so $\mathrm{FPB}(91, 22) = 1$ and integer solutions exist. Back-substitute:

$$1 = 22 - 7 \cdot 3 = 22 - 7(91 - 4 \cdot 22) = 29 \cdot 22 - 7 \cdot 91.$$

Multiplying by $5$,

$$5 = 145 \cdot 22 - 35 \cdot 91,$$

so $a = -35$, $b = 145$ is one integer solution. Check: $91(-35) + 22(145) = -3185 + 3190 = 5$. The general solution is $a = -35 + 22t$, $b = 145 - 91t$ for $t \in \mathbb{Z}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Cari FPB(91, 22) dengan algoritma Euclid.
- $91 = 4 \cdot 22 + 3$, $22 = 7 \cdot 3 + 1$, $3 = 3 \cdot 1 + 0$.
- FPB(91, 22) = 1, sehingga 1 bisa dinyatakan sebagai kombinasi linear 91 dan 22.
- Selesaikan persamaan $91 \cdot c + 22 \cdot d = 1$ dengan substitusi balik.
- $1 = 22 - 7 \cdot 3 = 22 - 7 \cdot (91 - 4 \cdot 22) = 22 - 7 \cdot 91 + 28 \cdot 22 = 29 \cdot 22 - 7 \cdot 91$.
- Kalikan kedua ruas dengan 5.
- $5 = 145 \cdot 22 - 35 \cdot 91$.
- Jadi, solusi bilangan bulat $a = -35$ dan $b = 145$.
