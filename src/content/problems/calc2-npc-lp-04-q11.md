---
id: "calc2-npc-lp-04-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 11
question_label: "1"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{\ln(1 + 1/n)}{\sqrt{n}}$$

## Hint

Use the inequality $\ln(1+t) \le t$ and compare with a $p$-series.

## Solution

All terms are positive for $n \ge 1$. Since $\ln(1+t) \le t$ for $t > -1$, with $t = \frac{1}{n}$,

$$\ln\left(1+\frac{1}{n}\right) \le \frac{1}{n},$$

hence

$$0 \le \frac{\ln(1+1/n)}{\sqrt{n}} \le \frac{1}{n^{3/2}}.$$

The $p$-series $\sum \frac{1}{n^{3/2}}$ converges because $p = \frac{3}{2} > 1$. By the direct comparison test the given series is $\boxed{\text{konvergen}}$.
