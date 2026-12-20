---
id: "calc2-npc-lp-04-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 19
question_label: "9"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints a stray 'x' after the series; it is transcribed verbatim as a constant factor."
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{n}{n^2+1}\,x$$

## Hint

Compare with the harmonic series using the limit comparison test.

## Solution

For $x \neq 0$ the terms have the sign of $x$. Compare with the harmonic series:

$$\frac{\frac{n}{n^2+1}}{\frac{1}{n}} = \frac{n^2}{n^2+1} \to 1.$$

Since $\sum \frac{1}{n}$ diverges, the limit comparison test shows that $\sum \frac{n}{n^2+1}\,x$ diverges for every $x \neq 0$ (it equals $0$ for $x = 0$). Hence the series is $\boxed{\text{divergen}}$ (untuk $x \neq 0$).
