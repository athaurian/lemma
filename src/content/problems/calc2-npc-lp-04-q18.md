---
id: "calc2-npc-lp-04-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 18
question_label: "8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q18.py"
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

$$\sum_{n=1}^{\infty} \frac{1}{n^2+1}\,x$$

## Hint

Compare with the convergent $p$-series $\sum \frac{1}{n^2}$.

## Solution

For $n \ge 1$ we have $n^2 + 1 \ge n^2$, so

$$\left|\frac{x}{n^2+1}\right| \le \frac{|x|}{n^2}.$$

The series $\sum \frac{1}{n^2}$ converges ($p$-series with $p = 2 > 1$), which means $\sum \frac{|x|}{n^2}$ converges too. By the direct comparison test the given series converges absolutely for every fixed $x$, so it is $\boxed{\text{konvergen}}$.
