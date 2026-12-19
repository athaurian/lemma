---
id: "dm2-preclass-quiz-03-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 03 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-03"
question_number: 6
question_label: "6"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 03_ Attempt review.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 correct (20.00/20.00)."
  - "Moodle multianswer with 8 fill-ins along a Fermat's Little Theorem trace. correct_choice is null because an unlabeled 8-value array would be meaningless, and the official value of every blank is tabulated in Rubric Notes."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 250-DPI page renders, and math OCR was unavailable (no NVIDIA_API_KEY)."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Lengkapi bagian-bagian berikut untuk menentukan solusi dari $5^{2000} \bmod 7$ dengan memanfaatkan **Fermat's Little Theorem**.

Dari soal, diketahui $a = 5$ dan $p = 7$.

Berdasarkan FLT, $a^{p-1} \equiv 1 \pmod p$. Sehingga, dapat dituliskan,

$5$ ^ [Blank] $\equiv 1 \pmod 7$

($5$ ^ [Blank])$^{333} \equiv 1^{333} \pmod 7$

$5$ ^ [Blank] $\equiv 1 \pmod 7$

$5$ ^ [Blank] $\cdot 5^2 \equiv 1 \cdot 5$ ^ [Blank] $\pmod 7$

$5$ ^ [Blank] $\equiv$ [Blank] (mod 7) (isi dengan bilangan bulat positif terkecil yang memenuhi)

Dengan demikian, $5^{2000} \bmod 7 =$ [Blank]

## Hint

Fermat's Little Theorem gives $5^{6} \equiv 1 \pmod 7$. Reduce the exponent 2000 modulo 6, keeping the remainder as a power of 5.

## Solution

Fermat's Little Theorem: if $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$. Here $a = 5$ and $p = 7$, so $5^6 \equiv 1 \pmod 7$.

Write $2000 = 6 \cdot 333 + 2$. Then

$$5^{2000} = (5^6)^{333} \cdot 5^2 \equiv 1^{333} \cdot 25 \equiv 4 \pmod 7.$$

The trace in the problem uses the same decomposition: $5^{1998} = (5^6)^{333} \equiv 1$, and $5^{2000} = 5^{1998} \cdot 5^2 \equiv 1 \cdot 25 \equiv 4 \pmod 7$.

The smallest positive representative is 4. Python check: `pow(5, 2000, 7) = 4`.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 6, state Correct).

Official accepted values (every blank marked correct in the review):

| Baris | Nilai yang diterima |
| --- | --- |
| $5^{\text{blank}} \equiv 1$ | 6 |
| $(5^{\text{blank}})^{333}$ | 6 |
| $5^{\text{blank}} \equiv 1$ | 1998 |
| $5^{\text{blank}} \cdot 5^2$ | 1998 |
| $1 \cdot 5^{\text{blank}}$ | 2 |
| $5^{\text{blank}} \equiv$ | 2000 |
| hasil (mod 7) | 4 |
| $5^{2000} \bmod 7$ | 4 |

Every value was re-checked with Python (`pow`) and the exponent split $2000 = 6 \cdot 333 + 2$.
