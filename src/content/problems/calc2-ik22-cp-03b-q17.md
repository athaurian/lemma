---
id: "calc2-ik22-cp-03b-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=1}^{\infty} \frac{5^{n}}{3^{n}+4^{n}}$$

## Hint

Divide numerator and denominator by $5^n$ and look at the size of the terms.

## Solution

Divide numerator and denominator by $5^{n}$:

$$a_n = \frac{5^{n}}{3^{n}+4^{n}} = \frac{1}{\left(\frac{3}{5}\right)^{n} + \left(\frac{4}{5}\right)^{n}}.$$

Since $\left(\frac{3}{5}\right)^{n} \le \left(\frac{4}{5}\right)^{n}$,

$$a_n \ge \frac{1}{2\left(\frac{4}{5}\right)^{n}} = \frac{1}{2}\left(\frac{5}{4}\right)^{n} \longrightarrow \infty.$$

The terms grow without bound, so they certainly do not converge to zero. By the divergence test the series diverges.

(The root test gives the same conclusion: $\sqrt[n]{a_n} \to \frac{5}{4} > 1$.)
