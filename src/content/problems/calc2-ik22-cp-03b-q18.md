---
id: "calc2-ik22-cp-03b-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=1}^{\infty} \frac{1}{n^{1+\frac{1}{n}}}$$

## Hint

Write $\frac{1}{n^{1+1/n}} = \frac{1}{n}\cdot\frac{1}{n^{1/n}}$ and use $n^{1/n} \to 1$.

## Solution

Write the general term as

$$a_n = \frac{1}{n^{1+\frac{1}{n}}} = \frac{1}{n}\cdot\frac{1}{n^{\frac{1}{n}}}.$$

It is a standard fact that $\sqrt[n]{n} = n^{1/n} \to 1$. Compare with the harmonic term $b_n = \frac{1}{n}$:

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{1}{n^{1/n}} = \frac{1}{1} = 1.$$

The harmonic series diverges and the limit is finite and positive, so by the limit comparison test the given series diverges.

(Equivalently, $n^{1/n} \le 2$ for all $n \ge 1$ gives $a_n \ge \frac{1}{2n}$, and comparison with the harmonic series concludes divergence.)
