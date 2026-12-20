---
id: "calc2-ik22-cp-03a-q37"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 37
question_label: "17"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q37.py"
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

Selidiki kekonvergenan deret berikut ini dengan menggunakan metode ordinary comparison test.

17. $\sum_{n=1}^{\infty} n\sin\left(\frac{1}{n}\right)$

## Hint

Bound $\sin t$ below on $\left[0, \frac{\pi}{2}\right]$ by $\frac{2}{\pi}t$ and compare with a constant series.

## Solution

For $n \ge 1$ we have $0 < \frac{1}{n} \le 1 < \frac{\pi}{2}$, and on $\left[0,\frac{\pi}{2}\right]$ the inequality $\sin t \ge \frac{2}{\pi}t$ holds. Therefore

$$n\sin\left(\frac{1}{n}\right) \ge n\cdot\frac{2}{\pi}\cdot\frac{1}{n} = \frac{2}{\pi}.$$

The series $\sum_{n=1}^{\infty}\frac{2}{\pi}$ diverges (its terms do not tend to $0$), so by the ordinary comparison test $\sum_{n=1}^{\infty} n\sin\left(\frac{1}{n}\right)$ diverges. Equivalently, $n\sin\left(\frac{1}{n}\right) \to 1 \neq 0$, so the $n$-th term test already gives divergence.