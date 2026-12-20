---
id: "calc2-ik22-cp-03b-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 7
question_label: "A7"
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
---

## Problem

Selidikilah kekonvergenan deret berikut ini. Sebutkan test apa yang digunakan.

$$\frac{1}{1^{2}+1} + \frac{2}{2^{2}+1} + \frac{3}{3^{2}+1} + \frac{4}{4^{2}+1} + \cdots$$

## Hint

The $n$-th term is $\frac{n}{n^2+1}$, which is essentially $\frac{1}{n}$. Compare with the harmonic series.

## Solution

The $n$-th term is

$$a_n = \frac{n}{n^2+1}.$$

Compare with the harmonic term $b_n = \frac{1}{n}$:

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{n}{n^2+1}\cdot n = \lim_{n\to\infty} \frac{n^2}{n^2+1} = 1.$$

The harmonic series $\sum \frac{1}{n}$ diverges and the limit is finite and positive, so by the limit comparison test the given series diverges.
