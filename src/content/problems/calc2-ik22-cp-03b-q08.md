---
id: "calc2-ik22-cp-03b-q08"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 8
question_label: "A8"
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

$$1 + \frac{1}{2\sqrt{2}} + \frac{1}{3\sqrt{3}} + \frac{1}{4\sqrt{4}} + \cdots$$

## Hint

Write each term as a power of $n$ and recognize a $p$-series.

## Solution

The $n$-th term is

$$a_n = \frac{1}{n\sqrt{n}} = \frac{1}{n^{3/2}}.$$

This is a $p$-series $\sum \frac{1}{n^{p}}$ with $p = \frac{3}{2} > 1$, so by the $p$-series test the series converges.
