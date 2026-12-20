---
id: "calc2-ik22-cp-03b-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 12
question_label: "A12"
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

$$\sum_{n=1}^{\infty} \left(\frac{1}{n^{3}} + \frac{1}{3^{n}}\right)$$

## Hint

Split the sum into two series and test each part.

## Solution

The series is the sum of two parts:

$$\sum_{n=1}^{\infty} \frac{1}{n^{3}} + \sum_{n=1}^{\infty} \frac{1}{3^{n}}.$$

The first is a $p$-series with $p = 3 > 1$, so it converges. The second is a geometric series with ratio $r = \frac{1}{3}$, $|r| < 1$, so it converges too. A sum of two convergent series converges, hence the given series converges.

For reference, the value is $\zeta(3) + \frac{1}{2}$, where $\zeta(3) \approx 1.2020569$.
