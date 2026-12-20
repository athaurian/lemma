---
id: "calc2-ik22-cp-03a-q32"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 32
question_label: "12"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q32.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03A - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (21-23 Februari 2023)."
  - "Printed numbering restarts at 1 in the Soal Deret Tak Hingga section, so question_number 21-40 follows document order while question_label keeps the printed number."
---

## Problem

Selidiki kekonvergenan deret berikut ini dengan menggunakan metode integral test.

12. $\sum_{n=1}^{\infty} \frac{3}{2n^2+1}$

## Hint

Take $f(x) = \frac{3}{2x^2+1}$ and integrate with the arctangent.

## Solution

Let $f(x) = \frac{3}{2x^2+1}$. It is positive, continuous, and decreasing for $x \ge 1$. The improper integral is finite:

$$\int_1^{\infty}\frac{3}{2x^2+1}\,dx = \frac{3}{\sqrt{2}}\left[\arctan\left(\sqrt{2}x\right)\right]_1^{\infty} = \frac{3}{\sqrt{2}}\left(\frac{\pi}{2} - \arctan\sqrt{2}\right).$$

By the integral test, the series $\sum_{n=1}^{\infty}\frac{3}{2n^2+1}$ converges.