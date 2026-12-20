---
id: "calc2-npc-lp-04-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 20
question_label: "10"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{n^3}{3^n}$$

## Hint

Apply the ratio test to $a_n = \frac{n^3}{3^n}$.

## Solution

With $a_n = \frac{n^3}{3^n}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^3}{3^{n+1}}\cdot\frac{3^n}{n^3} = \frac{1}{3}\left(\frac{n+1}{n}\right)^3 = \frac{1}{3}\left(1+\frac{1}{n}\right)^3 \to \frac{1}{3} < 1.$$

By the ratio test the series is $\boxed{\text{konvergen}}$. In fact, using $\sum n^3 x^n = \frac{x(1+4x+x^2)}{(1-x)^4}$ at $x = \frac{1}{3}$, the sum equals $\frac{33}{8}$.
