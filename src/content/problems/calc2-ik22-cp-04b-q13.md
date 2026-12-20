---
id: "calc2-ik22-cp-04b-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04B - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (14-16 Maret 2023) as 2022/2023 Even."
---

## Problem

Tentukan bentuk dari irisan kerucut berikut menggunakan operasi completing square dan tulislah persamaannya dalam bentuk standar.

13. $4x^{2} - 25y^{2} - 8x - 100y - 196 = 0$

## Hint

The squared terms have opposite signs. Complete both squares and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$4\left(x^{2} - 2x\right) - 25\left(y^{2} + 4y\right) = 196$$

$$4\left[\left(x - 1\right)^{2} - 1\right] - 25\left[\left(y + 2\right)^{2} - 4\right] = 196$$

$$4\left(x - 1\right)^{2} - 25\left(y + 2\right)^{2} = 196 + 4 - 100 = 100$$

$$\frac{\left(x - 1\right)^{2}}{25} - \frac{\left(y + 2\right)^{2}}{4} = 1$$

This is a hyperbola with center $\left(1, -2\right)$ whose transverse axis is along the $x$-direction, with semi-transverse axis $a = 5$ and semi-conjugate axis $b = 2$.
