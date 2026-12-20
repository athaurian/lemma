---
id: "calc2-ik22-cp-03a-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 26
question_label: "6"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q26.py"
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

6. $\sum_{k=1}^{\infty} \frac{4^{k+1}}{7^{k-1}}$

## Hint

Factor out the value of the first term and recognize a geometric series with ratio $\frac{4}{7}$.

## Solution

At $k = 1$ the term is $\frac{4^2}{7^0} = 16$, and each next term multiplies it by $\frac{4}{7}$:

$$\sum_{k=1}^{\infty}\frac{4^{k+1}}{7^{k-1}} = 16\sum_{k=1}^{\infty}\left(\frac{4}{7}\right)^{k-1} = 16\cdot\frac{1}{1-\frac{4}{7}} = 16\cdot\frac{7}{3} = \frac{112}{3}.$$

Since $\frac{4}{7} < 1$, the series converges and its sum is $\frac{112}{3}$.