---
id: "calc2-ik22-cp-04b-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q05.py"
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

5. $16x^{2} - 9y^{2} + 192x + 90y - 495 = 0$

## Hint

The squared terms have opposite signs. Complete both squares and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$16\left(x^{2} + 12x\right) - 9\left(y^{2} - 10y\right) = 495$$

$$16\left[\left(x + 6\right)^{2} - 36\right] - 9\left[\left(y - 5\right)^{2} - 25\right] = 495$$

$$16\left(x + 6\right)^{2} - 9\left(y - 5\right)^{2} = 495 + 576 - 225 = 846$$

$$\frac{\left(x + 6\right)^{2}}{\frac{423}{8}} - \frac{\left(y - 5\right)^{2}}{94} = 1$$

This is a hyperbola with center $\left(-6, 5\right)$ whose transverse axis is along the $x$-direction, with semi-transverse axis $a = \frac{3 \sqrt{94}}{4}$ and semi-conjugate axis $b = \sqrt{94}$.
