---
id: "dm2-postclass-quiz-02-q18"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Z (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-z"
question_number: 6
question_label: "6Z"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 3)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Temukan solusi pasangan bilangan bulat $a$ dan $b$ yang memenuhi persamaan

$$88 \cdot a + 21 \cdot b = 6$$

## Hint

Run the Euclidean algorithm on $88$ and $21$, back-substitute to write $\gcd(88,21) = 1$ as a linear combination, then multiply by $6$.

## Solution

The Euclidean algorithm gives

$$88 = 4 \cdot 21 + 4, \qquad 21 = 5 \cdot 4 + 1, \qquad 4 = 4 \cdot 1 + 0,$$

so $\mathrm{FPB}(88, 21) = 1$ and integer solutions exist. Back-substitute:

$$1 = 21 - 5 \cdot 4 = 21 - 5(88 - 4 \cdot 21) = 21 - 5 \cdot 88 + 20 \cdot 21 = 21 \cdot 21 - 5 \cdot 88.$$

Multiplying by $6$,

$$6 = 126 \cdot 21 - 30 \cdot 88,$$

so $a = -30$, $b = 126$ is one integer solution. Check: $88(-30) + 21(126) = -2640 + 2646 = 6$. The general solution is $a = -30 + 21t$, $b = 126 - 88t$ for $t \in \mathbb{Z}$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Cari FPB(88, 21) dengan algoritma Euclid.
- $88 = 4 \cdot 21 + 4$, $21 = 5 \cdot 4 + 1$, $4 = 4 \cdot 1 + 0$.
- FPB(88, 21) = 1, sehingga 1 bisa dinyatakan sebagai kombinasi linear 88 dan 21.
- Selesaikan persamaan $88 \cdot c + 21 \cdot d = 1$ dengan substitusi balik.
- $1 = 21 - 5 \cdot 4 = 21 - 5 \cdot (88 - 4 \cdot 21) = 21 - 5 \cdot 88 + 20 \cdot 21 = 21 \cdot 21 - 5 \cdot 88$.
- Kalikan kedua ruas dengan 6.
- $5 = 126 \cdot 21 - 30 \cdot 88$.
- Jadi, solusi bilangan bulat $a = -30$ dan $b = 126$.

[Verification Note: The product line should read $6 = 126 \cdot 21 - 30 \cdot 88$ (the rubric prints $5$ on the left). The pair $a = -30$, $b = 126$ is correct: $88(-30) + 21(126) = 6$.]
