---
id: "dm2-postclass-quiz-02-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Y (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-y"
question_number: 6
question_label: "6Y"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 3)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
  - "The Y sheet's header prints 'Tipe Soal: X' on every page (template typo); the variant is filed as Y from its filename and its distinct problem values."
---
## Problem

Temukan solusi pasangan bilangan bulat $a$ dan $b$ yang memenuhi persamaan

$$70 \cdot a + 17 \cdot b = 4$$

## Hint

Run the Euclidean algorithm on $70$ and $17$, back-substitute to write $\gcd(70,17) = 1$ as a linear combination, then multiply by $4$.

## Solution

The Euclidean algorithm gives

$$70 = 4 \cdot 17 + 2, \qquad 17 = 8 \cdot 2 + 1, \qquad 2 = 2 \cdot 1 + 0,$$

so $\mathrm{FPB}(70, 17) = 1$ and integer solutions exist. Back-substitute:

$$1 = 17 - 8 \cdot 2 = 17 - 8(70 - 4 \cdot 17) = 17 - 8 \cdot 70 + 32 \cdot 17 = 33 \cdot 17 - 8 \cdot 70.$$

Multiplying by $4$,

$$4 = 132 \cdot 17 - 32 \cdot 70,$$

so $a = -32$, $b = 132$ is one integer solution. Check: $70(-32) + 17(132) = -2240 + 2244 = 4$. The general solution is $a = -32 + 17t$, $b = 132 - 70t$ for $t \in \mathbb{Z}$.

The printed rubric collapses $17 + 32 \cdot 17$ to $49 \cdot 17$ and consequently prints $b = 196$. Its intermediate line $49 \cdot 17 - 8 \cdot 70 = 273$ is not $1$, and $70(-32) + 17(196) = 1092 \neq 4$.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Cari FPB(70, 17) dengan algoritma Euclid.
- $70 = 4 \cdot 17 + 2$, $17 = 8 \cdot 2 + 1$, $2 = 2 \cdot 1 + 0$.
- FPB(70, 17) = 1, sehingga 1 bisa dinyatakan sebagai kombinasi linear 70 dan 17.
- Selesaikan persamaan $70 \cdot c + 17 \cdot d = 1$ dengan substitusi balik.
- $1 = 17 - 8 \cdot 2 = 17 - 8 \cdot (70 - 4 \cdot 17) = 17 - 8 \cdot 70 + 32 \cdot 17 = 49 \cdot 17 - 8 \cdot 70$.
- Kalikan kedua ruas dengan 4.
- $4 = 196 \cdot 17 - 32 \cdot 70$.
- Jadi, solusi bilangan bulat $a = -32$ dan $b = 196$.

[Verification Note: Back-substitution gives $1 = 33 \cdot 17 - 8 \cdot 70$, so multiplying by 4 gives $4 = 132 \cdot 17 - 32 \cdot 70$, and the correct pair is $a = -32$, $b = 132$. The rubric's $49 \cdot 17$ conflates the coefficient $1$ of $17$ with the value $17$ itself.]
