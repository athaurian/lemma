---
id: "dm2-postclass-quiz-03-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Alpha (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-alpha"
question_number: 1
question_label: "1-Alpha"
points: 25
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Alpha.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "Alpha, Beta and Gamma are parallel variants of the same quiz, filed as separate papers."
---

## Problem

Tentukan bilangan pada $Z_{89}$ yang merupakan invers (perkalian) dari 40 modulo 89.

Tunjukkan langkah penyelesaian Anda.

## Hint

Apply the Euclidean algorithm to 40 and 89, then back-substitute to write 1 as a linear combination of the two numbers. The coefficient of 40 is the inverse.

## Solution

Since $\gcd(40,89) = 1$, the number 40 has a multiplicative inverse modulo 89. The Euclidean algorithm gives

$$\begin{aligned} 89 &= 2 \cdot 40 + 9 \\ 40 &= 4 \cdot 9 + 4 \\ 9 &= 2 \cdot 4 + 1 \\ 4 &= 4 \cdot 1 + 0 \end{aligned}$$

Back-substituting the remainders:

$$1 = 9 - 2 \cdot 4 = 9 - 2(40 - 4 \cdot 9) = 9 \cdot 9 - 2 \cdot 40$$

$$9 \cdot 9 - 2 \cdot 40 = 9(89 - 2 \cdot 40) - 2 \cdot 40 = 9 \cdot 89 - 20 \cdot 40$$

Hence $-20 \cdot 40 \equiv 1 \pmod{89}$, so the inverse is $-20 \equiv 69 \pmod{89}$. Check: $40 \cdot 69 = 2760 = 31 \cdot 89 + 1$.

## Rubric Notes

Point weight printed in the source: 25 points.

Official solution, verbatim (math in KaTeX):

Karena FPB(40, 89) = 1, 1 bisa dinyatakan sebagai kombinasi linear 40 dan 89.

Algoritma Euclid

$$\begin{aligned} 89 &= 2 \cdot 40 + 9 \\ 40 &= 4 \cdot 9 + 4 \\ 9 &= 2 \cdot 4 + 1 \\ 4 &= 4 \cdot 1 + 0 \end{aligned}$$

Bezout theorem

$$1 = 9 - 2 \cdot 4$$

$$1 = 9 - 2 \cdot (40 - 4 \cdot 9) = 9 \cdot 9 - 2 \cdot 40$$

$$1 = 9 \cdot (89 - 2 \cdot 40) - 2 \cdot 40 = 9 \cdot 89 - 20 \cdot 40$$

Invers 40 (mod 89) $\equiv$ -20 (mod 89)

Bilangan pada $Z_{89}$ yang merupakan invers 40 (mod 89) adalah 69