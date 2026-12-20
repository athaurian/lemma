---
id: "calc2-npc-lp-04-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 15
question_label: "5"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{\sin^2(n)}{n^2 + 1}$$

## Hint

Bound $\sin^2(n)$ and compare with $\sum \frac{1}{n^2}$.

## Solution

Since $0 \le \sin^2 n \le 1$,

$$0 \le \frac{\sin^2 n}{n^2+1} \le \frac{1}{n^2+1} \le \frac{1}{n^2}.$$

The $p$-series $\sum \frac{1}{n^2}$ converges ($p = 2 > 1$), so by the direct comparison test the given series is $\boxed{\text{konvergen}}$ (absolutely).
