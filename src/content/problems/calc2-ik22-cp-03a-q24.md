---
id: "calc2-ik22-cp-03a-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 24
question_label: "4"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q24.py"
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

Periksa apakah deret berikut konvergen atau divergen. Jika konvergen, carilah jumlahnya.

4. $\sum_{n=1}^{\infty} \sqrt[n]{2}$

## Hint

Compute the limit of $\sqrt[n]{2}$ as $n \to \infty$.

## Solution

The general term is $a_n = 2^{1/n}$. Since $\frac{1}{n} \to 0$ and $2^x$ is continuous at $x = 0$,

$$\lim_{n\to\infty} 2^{1/n} = 2^0 = 1 \neq 0.$$

The terms do not tend to $0$, so the series diverges by the $n$-th term test.