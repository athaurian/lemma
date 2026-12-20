---
id: "calc2-ik22-cp-03b-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 5
question_label: "A5"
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

$$\frac{1}{2^{2}} + \frac{2}{3^{2}} + \frac{3}{4^{2}} + \frac{4}{5^{2}} + \cdots$$

## Hint

Read off the general term $\frac{n}{(n+1)^2}$ and compare it with the harmonic series.

## Solution

The $n$-th term of the sum is

$$a_n = \frac{n}{(n+1)^2}.$$

Compare with the harmonic term $b_n = \frac{1}{n}$:

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{n}{(n+1)^2}\cdot n = \lim_{n\to\infty} \frac{n^2}{(n+1)^2} = 1.$$

The limit is finite and positive, and $\sum \frac{1}{n}$ diverges, so by the limit comparison test $\sum \frac{n}{(n+1)^2}$ diverges.
