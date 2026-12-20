---
id: "calc2-npc-lp-04-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 14
question_label: "4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=2}^{\infty} \frac{1}{\sqrt{n}\,\ln n}$$

## Hint

Compare with the divergent $p$-series $n^{-3/4}$ and show the ratio of terms is unbounded.

## Solution

The terms $a_n = \frac{1}{\sqrt{n}\ln n}$ are positive for $n \ge 2$. Compare with $b_n = \frac{1}{n^{3/4}}$, which is a $p$-series with $p = \frac{3}{4} \le 1$, so it diverges:

$$\frac{a_n}{b_n} = \frac{n^{3/4}}{\sqrt{n}\,\ln n} = \frac{n^{1/4}}{\ln n} \to \infty.$$

Since $\sum b_n$ diverges and $\frac{a_n}{b_n} \to \infty$, the limit comparison test gives that $\sum a_n$ is $\boxed{\text{divergen}}$.
