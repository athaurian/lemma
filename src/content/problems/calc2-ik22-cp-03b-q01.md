---
id: "calc2-ik22-cp-03b-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 1
question_label: "A1"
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
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (28 Februari - 2 Maret 2023) as 2022/2023 Even."
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\sum_{n=1}^{\infty} \frac{n+3}{n^{2}\sqrt{n}}$$

## Hint

For large $n$ the numerator behaves like $n$ and the denominator like $n^{5/2}$, so compare the general term with a $p$-series.

## Solution

Write the general term as

$$a_n = \frac{n+3}{n^{2}\sqrt{n}} = \frac{n+3}{n^{5/2}}.$$

For large $n$ the dominant power is $n/n^{5/2} = 1/n^{3/2}$. Take the comparison series $b_n = 1/n^{3/2}$, a $p$-series with $p = 3/2 > 1$, so $\sum b_n$ converges. Then

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{n+3}{n^{5/2}}\cdot n^{3/2} = \lim_{n\to\infty} \frac{n+3}{n} = 1.$$

The limit is finite and positive, so by the limit comparison test $\sum a_n$ converges.
