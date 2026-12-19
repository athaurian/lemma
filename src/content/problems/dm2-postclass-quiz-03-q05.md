---
id: "dm2-postclass-quiz-03-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Beta (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-beta"
question_number: 1
question_label: "1-Beta"
points: 25
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Beta.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Beta.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "The official solution prints the inverse as congruent to 13 modulo 89, which is a modulus typo for 81."
---

## Problem

Tentukan bilangan pada $Z_{81}$ yang merupakan invers (perkalian) dari 25 modulo 81.

Tunjukkan langkah penyelesaian Anda.

## Hint

Apply the Euclidean algorithm to 25 and 81, then back-substitute to write 1 as a linear combination of the two numbers. The coefficient of 25 is the inverse.

## Solution

Since $\gcd(25,81) = 1$, the number 25 has a multiplicative inverse modulo 81. The Euclidean algorithm gives

$$\begin{aligned} 81 &= 3 \cdot 25 + 6 \\ 25 &= 4 \cdot 6 + 1 \\ 6 &= 6 \cdot 1 + 0 \end{aligned}$$

Back-substituting:

$$1 = 25 - 4 \cdot 6 = 25 - 4(81 - 3 \cdot 25) = 13 \cdot 25 - 4 \cdot 81.$$

Hence $13 \cdot 25 \equiv 1 \pmod{81}$, so the inverse is 13. Check: $25 \cdot 13 = 325 = 4 \cdot 81 + 1$.

## Rubric Notes

Point weight printed in the source: 25 points.

Official solution, verbatim (math in KaTeX):

Karena FPB(25, 81) = 1, 1 bisa dinyatakan sebagai kombinasi linear 25 dan 81.

Algoritma Euclid

$$\begin{aligned} 81 &= 3 \cdot 25 + 6 \\ 25 &= 4 \cdot 6 + 1 \\ 6 &= 6 \cdot 1 + 0 \end{aligned}$$

Bezout theorem

$$1 = 25 - 4 \cdot 6$$

$$1 = 25 - 4 \cdot (81 - 3 \cdot 25) = 13 \cdot 25 - 4 \cdot 81$$

Invers 25 (mod 81) $\equiv$ 13 (mod 89)

Bilangan pada $Z_{81}$ yang merupakan invers 25 (mod 81) adalah 13

[Verification Note: $25 \cdot 13 = 325 = 4 \cdot 81 + 1$, so 13 is the inverse of 25 modulo 81. The printed "(mod 89)" is a modulus typo.]