---
id: "calc2-ik22-cp-03a-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (21-23 Februari 2023)"
paper_slug: "calc2-ik22-cp-03a"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03a-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03A - Barisan & Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (21-23 Februari 2023)."
---

## Problem

Tuliskan formula eksplisit $a_n$ untuk barisan berikut, dan periksa apakah konvergen atau divergen.

7. $-1,\ \frac{2}{3},\ -\frac{3}{5},\ \frac{4}{7},\ -\frac{5}{9},\ \ldots$

## Hint

The signs alternate and the denominators are the odd numbers. Examine the even-indexed and odd-indexed terms as separate sequences.

## Solution

The signs alternate, and the magnitudes are $1, \frac{2}{3}, \frac{3}{5}, \frac{4}{7}, \frac{5}{9}, \ldots$, so

$$a_n = (-1)^n \frac{n}{2n-1}.$$

Along the even terms,

$$\lim_{k\to\infty} a_{2k} = \lim_{k\to\infty} \frac{2k}{4k-1} = \frac{1}{2},$$

while along the odd terms,

$$\lim_{k\to\infty} a_{2k-1} = \lim_{k\to\infty} -\frac{2k-1}{4k-3} = -\frac{1}{2}.$$

The two subsequences have different limits, so the sequence diverges. It oscillates between values close to $-\frac{1}{2}$ and $\frac{1}{2}$.