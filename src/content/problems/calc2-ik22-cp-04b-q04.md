---
id: "calc2-ik22-cp-04b-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q04.py"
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

4. $4x^{2} - 4y^{2} - 2x + 2y + 1 = 0$

## Hint

The squared terms have opposite signs. Complete both squares and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$4\left(x^{2} - \frac{1}{2}x\right) - 4\left(y^{2} - \frac{1}{2}y\right) = -1$$

$$4\left[\left(x - \frac{1}{4}\right)^{2} - \frac{1}{16}\right] - 4\left[\left(y - \frac{1}{4}\right)^{2} - \frac{1}{16}\right] = -1$$

$$4\left(x - \frac{1}{4}\right)^{2} - 4\left(y - \frac{1}{4}\right)^{2} = -1 + \frac{1}{4} - \frac{1}{4} = -1$$

$$\frac{\left(y - \frac{1}{4}\right)^{2}}{\frac{1}{4}} - \frac{\left(x - \frac{1}{4}\right)^{2}}{\frac{1}{4}} = 1$$

This is a hyperbola with center $\left(\frac{1}{4}, \frac{1}{4}\right)$ whose transverse axis is along the $y$-direction, with semi-transverse axis $a = \frac{1}{2}$ and semi-conjugate axis $b = \frac{1}{2}$.
