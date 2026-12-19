---
id: "dm2-preclass-quiz-03-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 03 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-03"
question_number: 4
question_label: "4"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 03_ Attempt review.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (20.00/20.00)."
  - "Moodle multianswer with 18 fill-ins along a back-substitution trace. correct_choice is null because an unlabeled 18-value array would be meaningless, and the official value of every blank is tabulated in Rubric Notes."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 250-DPI page renders, and math OCR was unavailable (no NVIDIA_API_KEY)."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Lengkapi bagian-bagian berikut untuk menentukan solusi dari **sistem kongruensi linear** $x \equiv 3 \pmod 6$ dan $x \equiv 4 \pmod 7$ menggunakan metode **Back Substitution**.

Kongruensi linear pertama, $x \equiv 3 \pmod 6$, dapat ditulis sebagai

$x =$ [Blank] $\cdot p +$ [Blank], dengan $p$ adalah sembarang bilangan bulat. ................................................. (i)

Substitusikan nilai $x$ tersebut ke kongruensi linear kedua.

$x \equiv 4 \pmod 7$

[Blank] $\cdot p +$ [Blank] $\equiv 4 \pmod 7$

[Blank] $\cdot p \equiv$ [Blank] (mod 7)

$p \equiv$ [Blank] (mod 7) (isi dengan bilangan bulat positif terkecil yang memenuhi)

$p =$ [Blank] $\cdot q +$ [Blank], dengan $q$ adalah sembarang bilangan bulat.

Substitusikan nilai $p$ tersebut ke nilai $x$ pada (i).

$x =$ [Blank] $\cdot$ ( [Blank] $\cdot q +$ [Blank] ) $+$ [Blank]

$x =$ [Blank] $\cdot q +$ [Blank]

$x \equiv$ [Blank] (mod [Blank] )

Bilangan bulat positif terkecil yang memenuhi $x$ adalah ... [Blank]

## Hint

The first congruence already fixes the residue modulo 6, so write $x = 6p + 3$ and impose the second congruence on $p$. After solving for $p$ modulo 7, substitute $p = 7q + 6$ back into $x$.

## Solution

The first congruence $x \equiv 3 \pmod 6$ means $x = 6p + 3$ with $p \in \mathbb{Z}$.

Substitute this into $x \equiv 4 \pmod 7$:

$$6p + 3 \equiv 4 \pmod 7 \implies 6p \equiv 1 \pmod 7.$$

Since $6 \equiv -1 \pmod 7$, the last congruence is $-p \equiv 1$, so $p \equiv -1 \equiv 6 \pmod 7$, and the smallest positive choice is $p = 6$.

Write $p = 7q + 6$. Then

$$x = 6(7q + 6) + 3 = 42q + 39,$$

so $x \equiv 39 \pmod{42}$.

The smallest positive solution is 39. Check: $39 \equiv 3 \pmod 6$ and $39 \equiv 4 \pmod 7$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 4, state Correct).

Official accepted values (every blank marked correct in the review):

| Baris | Nilai yang diterima |
| --- | --- |
| $x = 6 \cdot p + 3$ | 6, 3 |
| $6p + 3 \equiv 4$ | 6, 3 |
| $6p \equiv 1$ | 6, 1 |
| $p \equiv 6$ | 6 |
| $p = 7q + 6$ | 7, 6 |
| $x = 6(7q + 6) + 3$ | 6, 7, 6, 3 |
| $x = 42q + 39$ | 42, 39 |
| $x \equiv 39 \pmod{42}$ | 39, 42 |
| Bilangan bulat positif terkecil | 39 |

The full trace was re-checked with sympy by solving each congruence step and testing $39$ against both moduli.
