---
id: "calc2-ik22-cp-03a-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 25
question_label: "5"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q25.py"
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

5. $\sum_{k=1}^{\infty}\left[5\left(\frac{1}{2}\right)^k - 3\left(\frac{1}{7}\right)^{k+1}\right]$

## Hint

Treat the two geometric pieces separately.

## Solution

The series is a difference of two geometric series:

$$\sum_{k=1}^{\infty}\left[5\left(\frac{1}{2}\right)^k - 3\left(\frac{1}{7}\right)^{k+1}\right] = 5\sum_{k=1}^{\infty}\left(\frac{1}{2}\right)^k - 3\sum_{k=1}^{\infty}\left(\frac{1}{7}\right)^{k+1}.$$

The first sum is $\frac{1/2}{1-1/2} = 1$. The second sum is

$$\sum_{k=1}^{\infty}\left(\frac{1}{7}\right)^{k+1} = \frac{\frac{1}{49}}{1-\frac{1}{7}} = \frac{1}{49}\cdot\frac{7}{6} = \frac{1}{42}.$$

Hence the series converges and

$$5\cdot 1 - 3\cdot\frac{1}{42} = 5 - \frac{1}{14} = \frac{69}{14}.$$