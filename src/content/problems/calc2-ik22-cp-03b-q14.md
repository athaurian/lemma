---
id: "calc2-ik22-cp-03b-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 14
question_label: "A14"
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

$$\sum_{n=1}^{\infty} \tan\left(\frac{1}{n}\right)$$

## Hint

For small $u$, $\tan u \approx u$. Compare with the harmonic series.

## Solution

Let $a_n = \tan\left(\frac{1}{n}\right)$ and $b_n = \frac{1}{n}$. Since $\frac{1}{n} \to 0$ and $\lim_{u\to 0} \frac{\tan u}{u} = 1$,

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{\tan(1/n)}{1/n} = 1.$$

The harmonic series $\sum \frac{1}{n}$ diverges and the limit is finite and positive, so by the limit comparison test $\sum \tan\left(\frac{1}{n}\right)$ diverges.
