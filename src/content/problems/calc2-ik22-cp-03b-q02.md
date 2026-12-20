---
id: "calc2-ik22-cp-03b-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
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

$$\sum_{n=1}^{\infty} \frac{n^{2}}{n!}$$

## Hint

The factorial invites the ratio test.

## Solution

With $a_n = \frac{n^2}{n!}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{(n+1)!}\cdot\frac{n!}{n^2} = \frac{(n+1)^2}{(n+1)\,n^2} = \frac{n+1}{n^2}.$$

Since $\lim_{n\to\infty} \frac{n+1}{n^2} = 0 < 1$, the ratio test gives that $\sum \frac{n^2}{n!}$ converges.

As a check of the value, $n^2 = n(n-1) + n$, which gives $\sum_{n=1}^{\infty} \frac{n^2}{n!} = \sum_{n=1}^{\infty} \frac{1}{(n-2)!} + \sum_{n=1}^{\infty} \frac{1}{(n-1)!} = 2e$.
