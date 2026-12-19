---
id: "dm2-preclass-quiz-03-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 03 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-03"
question_number: 5
question_label: "5"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 03_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (20.00/20.00)."
  - "Moodle multianswer with 8 fill-ins along a Chinese Remainder Theorem trace. correct_choice is null because an unlabeled 8-value array would be meaningless, and the official value of every blank is tabulated in Rubric Notes."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 250-DPI page renders, and math OCR was unavailable (no NVIDIA_API_KEY)."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Lengkapi bagian-bagian berikut untuk menentukan solusi dari **sistem kongruensi linear** $x \equiv 3 \pmod 6$ dan $x \equiv 4 \pmod 7$ menggunakan metode **Chinese Remainder Theorem**.

Berdasarkan sistem kongruensi linear tersebut, diketahui

$a_1 = 3$, $a_2 = 4$, $m_1 = 6$, dan $m_2 = 7$.

$m = m_1 \cdot m_2 =$ [Blank]

$M_1 = m/m_1 =$ [Blank]

$M_2 = m/m_2 =$ [Blank]

$y_1 =$ invers $M_1$ modulo $m_1 =$ [Blank] (isi dengan bilangan bulat positif terkecil yang memenuhi)

$y_2 =$ invers $M_2$ modulo $m_2 =$ [Blank] (isi dengan bilangan bulat positif terkecil yang memenuhi)

$x \equiv a_1 \cdot M_1 \cdot y_1 + a_2 \cdot M_2 \cdot y_2 \pmod m$

$x \equiv$ [Blank] (mod [Blank] )

Bilangan bulat positif terkecil yang memenuhi $x$ adalah ... [Blank]

## Hint

For CRT with two coprime moduli, build $m = m_1 m_2$ and $M_i = m/m_i$, then invert each $M_i$ modulo $m_i$ and combine the residues as $x \equiv \sum a_i M_i y_i \pmod m$.

## Solution

The moduli 6 and 7 are coprime, which gives a unique solution modulo 42.

- $m = m_1 m_2 = 6 \cdot 7 = 42$
- $M_1 = m/m_1 = 7$
- $M_2 = m/m_2 = 6$
- $y_1$ is the inverse of 7 modulo 6: $7 \equiv 1 \pmod 6$, so $y_1 = 1$
- $y_2$ is the inverse of 6 modulo 7: $6 \cdot 6 = 36 \equiv 1 \pmod 7$, so $y_2 = 6$

Combine the residues:

$$x \equiv a_1 M_1 y_1 + a_2 M_2 y_2 = 3 \cdot 7 \cdot 1 + 4 \cdot 6 \cdot 6 = 21 + 144 = 165 \pmod{42}.$$

Since $165 = 3 \cdot 42 + 39$, the solution is $x \equiv 39 \pmod{42}$, and the smallest positive representative is 39.

Check: $39 \equiv 3 \pmod 6$ and $39 \equiv 4 \pmod 7$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 5, state Correct).

Official accepted values (every blank marked correct in the review):

| Baris | Nilai yang diterima |
| --- | --- |
| $m = m_1 \cdot m_2$ | 42 |
| $M_1 = m/m_1$ | 7 |
| $M_2 = m/m_2$ | 6 |
| $y_1 =$ invers $M_1$ modulo $m_1$ | 1 |
| $y_2 =$ invers $M_2$ modulo $m_2$ | 6 |
| $x \equiv$ | 165 |
| modulus | 42 |
| Bilangan bulat positif terkecil | 39 |

Every value was re-checked with sympy (`mod_inverse` and the CRT formula evaluated directly).
