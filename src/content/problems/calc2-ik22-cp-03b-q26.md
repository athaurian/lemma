---
id: "calc2-ik22-cp-03b-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 26
question_label: "B8"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode convergence test.

$$\sum_{n=1}^{\infty} (-1)^{n} \frac{1.1^{n}}{n^{4}}$$

## Hint

Check whether the terms go to zero before reaching for a convergence test.

## Solution

The absolute value of the $n$-th term is

$$\left|a_n\right| = \frac{1.1^{n}}{n^{4}}.$$

Its ratio is

$$\frac{|a_{n+1}|}{|a_n|} = 1.1\left(\frac{n}{n+1}\right)^{4} \longrightarrow 1.1 > 1,$$

so $|a_n| \to \infty$ (for instance $1.1^{n}$ grows exponentially while $n^4$ grows polynomially). The terms of the series therefore do not converge to zero.

By the divergence test the series diverges.
