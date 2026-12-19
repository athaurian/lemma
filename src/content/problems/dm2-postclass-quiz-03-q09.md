---
id: "dm2-postclass-quiz-03-q09"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 03 - Tipe Gamma (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-03-gamma"
question_number: 1
question_label: "1-Gamma"
points: 25
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ3/contoh_solusi-PCQ-03-Gamma.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the question stem, so the Problem section is transcribed from it."
  - "Academic year and term inferred from the printed date (Kamis, 19 Februari 2026) as 2025/2026 Even."
  - "16 and 86 are not coprime, so the requested inverse does not exist and the official solution says so."
---

## Problem

Tentukan bilangan pada $Z_{86}$ yang merupakan invers (perkalian) dari 16 modulo 86.

Tunjukkan langkah penyelesaian Anda.

## Hint

An inverse of 16 modulo 86 exists only if $\gcd(16,86) = 1$. Run the Euclidean algorithm and see what the last nonzero remainder is.

## Solution

The Euclidean algorithm gives

$$\begin{aligned} 86 &= 5 \cdot 16 + 6 \\ 16 &= 2 \cdot 6 + 4 \\ 6 &= 1 \cdot 4 + 2 \\ 4 &= 2 \cdot 2 + 0 \end{aligned}$$

so $\gcd(16,86) = 2$. An inverse would be a solution of $16x \equiv 1 \pmod{86}$, but a linear congruence $ax \equiv b \pmod{m}$ is solvable only when $\gcd(a,m) \mid b$. Here $2 \nmid 1$, so the congruence has no solution. Hence no number in $Z_{86}$ is the multiplicative inverse of 16.

## Rubric Notes

Point weight printed in the source: 25 points.

Official solution, verbatim (math in KaTeX):

Algoritma Euclid

$$\begin{aligned} 86 &= 5 \cdot 16 + 6 \\ 16 &= 2 \cdot 6 + 4 \\ 6 &= 1 \cdot 4 + 2 \\ 4 &= 2 \cdot 2 + 0 \end{aligned}$$

FPB(16, 86) = 2

Penyelesaian invers (perkalian) dari 16 modulo 86 adalah solusi penyelesaian kongruensi linear

$$16 \cdot x \equiv 1 \pmod{86}$$

FPB(16, 86) = 2 tidak bisa habis membagi 1.

Akibatnya kongruensi linear tersebut tidak memiliki solusi.

Tidak ada bilangan pada $Z_{86}$ yang merupakan invers 16 (mod 86)