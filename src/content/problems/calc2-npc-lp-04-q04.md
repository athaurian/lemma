---
id: "calc2-npc-lp-04-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$a_n = \ln(n+3) - \ln(n) + 3$$

## Hint

Combine the logarithms into a single logarithm and use $\ln(1+t) \to 0$ as $t \to 0$.

## Solution

Using $\ln A - \ln B = \ln\frac{A}{B}$,

$$a_n = \ln\frac{n+3}{n} + 3 = \ln\left(1 + \frac{3}{n}\right) + 3.$$

As $n \to \infty$ we have $\frac{3}{n} \to 0$, and by continuity of $\ln$ at $1$,

$$\lim_{n\to\infty} a_n = \ln(1 + 0) + 3 = 3.$$

The sequence is $\boxed{\text{konvergen dengan limit } 3}$.
