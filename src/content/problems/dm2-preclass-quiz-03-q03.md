---
id: "dm2-preclass-quiz-03-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 03 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-03"
question_number: 3
question_label: "3"
points: 20
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "11"
  - "11"
  - "11"
  - "55"
  - "55"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 03_ Attempt review.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (20.00/20.00)."
  - "Guided fill-in for solving one linear congruence. Attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 250-DPI page renders, and math OCR was unavailable (no NVIDIA_API_KEY)."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Lengkapi bagian-bagian berikut untuk menentukan solusi dari $23x \equiv 5 \pmod{63}$.

Invers dari 23 modulo 63 adalah ... [Blank] (isi dengan bilangan positif terkecil yang memenuhi).

Berdasarkan nilai invers 23 modulo 63, maka dapat dituliskan bahwa

$23 \cdot$ [Blank] $\equiv 1 \pmod{63}$ (Petunjuk: Jawaban bagian ini sama dengan bagian sebelumnya).

$23 \cdot$ [Blank] $\cdot 5 \equiv 1 \cdot 5 \pmod{63}$

$23 \cdot$ [Blank] $\equiv 5 \pmod{63}$

Dengan demikian, $x \equiv$ [Blank] $(\bmod 63)$

## Hint

Find the inverse of 23 modulo 63 with the extended Euclidean algorithm, then multiply both sides of the congruence by that inverse.

## Solution

$23 \cdot 11 = 253 = 4 \cdot 63 + 1$, so 11 is the inverse of 23 modulo 63, and it is the smallest positive one.

Multiplying $23x \equiv 5 \pmod{63}$ by 11 gives $253x \equiv 55 \pmod{63}$. Since $253 \equiv 1 \pmod{63}$, this reduces to $x \equiv 55 \pmod{63}$.

Check: $23 \cdot 55 = 1265 = 20 \cdot 63 + 5$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 3, state Correct).

Official accepted values (every blank marked correct in the review):

- Invers dari 23 modulo 63: 11
- $23 \cdot$ blank $\equiv 1 \pmod{63}$: 11
- $23 \cdot$ blank $\cdot 5 \equiv 1 \cdot 5 \pmod{63}$: 11
- $23 \cdot$ blank $\equiv 5 \pmod{63}$: 55
- $x \equiv$ blank $(\bmod 63)$: 55

The inverse and the solution $x \equiv 55 \pmod{63}$ were re-checked with sympy (`mod_inverse` and direct multiplication).
