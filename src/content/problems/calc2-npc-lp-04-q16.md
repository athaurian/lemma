---
id: "calc2-npc-lp-04-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 16
question_label: "6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian B - Infinite Series. Selidikilah kekonvergenan deret berikut ini dengan menggunakan metode yang sesuai.

$$\sum_{n=1}^{\infty} \left(\frac{1}{3^n} + \frac{1}{4^n}\right)$$

## Hint

Split the series into two geometric series.

## Solution

The series is a sum of two geometric series, each with ratio smaller than $1$ in absolute value:

$$\sum_{n=1}^{\infty} \frac{1}{3^n} = \frac{1/3}{1 - 1/3} = \frac{1}{2}, \qquad \sum_{n=1}^{\infty} \frac{1}{4^n} = \frac{1/4}{1 - 1/4} = \frac{1}{3}.$$

Since both converge,

$$\sum_{n=1}^{\infty} \left(\frac{1}{3^n} + \frac{1}{4^n}\right) = \frac{1}{2} + \frac{1}{3} = \boxed{\frac{5}{6}},$$

so the series is $\boxed{\text{konvergen}}$.
