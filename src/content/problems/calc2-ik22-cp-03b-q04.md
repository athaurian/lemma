---
id: "calc2-ik22-cp-03b-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 4
question_label: "A4"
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
audit_notes:
  - "Academic year and term inferred from the printed date (28 Februari - 2 Maret 2023) as 2022/2023 Even."
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=2}^{\infty} \left(1 - \frac{1}{n}\right)^{n}$$

## Hint

The general term has a nonzero limit, which is exactly what the divergence test looks for.

## Solution

Rewrite the general term in the standard form:

$$\left(1 - \frac{1}{n}\right)^{n} = \left(1 + \frac{-1}{n}\right)^{n} \longrightarrow e^{-1} = \frac{1}{e}.$$

Since $\lim_{n\to\infty} a_n = \frac{1}{e} \neq 0$, the terms do not converge to zero. By the divergence test (the $n$-th term test) the series diverges.
