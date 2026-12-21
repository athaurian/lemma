---
id: "alin-slides-03-1-spl-8-feb-2023-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 12
question_label: "Membaca SPL: latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 45)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the 03_1 SPL deck."
---

## Problem

Membaca SPL: latihan. Bacalah SPL yang dinyatakan oleh setiap matriks augmented berikut.

(a)
$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right]$$

(b)
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 6 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 4 \end{array}\right]$$

(c)
$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{array}\right]$$

## Hint

Each row is one equation. The entries left of the bar are the coefficients of $x_1, x_2, x_3$ in that order, and the entry right of the bar is the constant.

## Solution

**(a)**
$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

**(b)**
$$\begin{aligned} x_1 &= 6 \\ x_2 &= 0 \\ x_3 &= 4 \end{aligned}$$
The matrix is already in reduced row echelon form, so the solution reads off directly as $x_1 = 6$, $x_2 = 0$, $x_3 = 4$.

**(c)**
$$\begin{aligned} x_1 &= 2 \\ x_2 &= 0 \\ x_3 &= 0 \end{aligned}$$
Again the matrix is in reduced row echelon form, and the solution is $x_1 = 2$, $x_2 = 0$, $x_3 = 0$.
