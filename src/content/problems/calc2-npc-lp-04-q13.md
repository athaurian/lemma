---
id: "calc2-npc-lp-04-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 13
question_label: "3"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \frac{\ln(n^2 + 1)}{n^{3/2}}$$

## Hint

Compare with the $p$-series $n^{-5/4}$ and show the ratio of terms converges to $0$.

## Solution

The terms $a_n = \frac{\ln(n^2+1)}{n^{3/2}}$ are positive. Compare with $b_n = \frac{1}{n^{5/4}}$:

$$\frac{a_n}{b_n} = \frac{\ln(n^2+1)}{n^{3/2}}\cdot n^{5/4} = \frac{\ln(n^2+1)}{n^{1/4}} \to 0,$$

because the logarithm grows more slowly than any positive power of $n$. The series $\sum b_n$ is a $p$-series with $p = \frac{5}{4} > 1$, so it converges. Since $\frac{a_n}{b_n} \to 0$, the limit comparison test gives that $\sum a_n$ is $\boxed{\text{konvergen}}$.
