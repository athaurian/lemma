---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–6, use matrix inversion to find the production vector $\mathbf{x}$ that meets the demand $\mathbf{d}$ for the consumption matrix $C$.
$$C = \begin{bmatrix} 0.3 & 0.1 \\ 0.3 & 0.7 \end{bmatrix}, \qquad \mathbf{d} = \begin{bmatrix} 22 \\ 14 \end{bmatrix}$$

## Hint

Compute $(I - C)^{-1}$ and then $\mathbf{x} = (I - C)^{-1}\mathbf{d}$.

## Solution

$$I - C = \begin{bmatrix} 0.7 & -0.1 \\ -0.3 & 0.3 \end{bmatrix}, \qquad \det(I - C) = 0.21 - 0.03 = 0.18 = \frac{9}{50}.$$
$$(I - C)^{-1} = \frac{50}{9}\begin{bmatrix} 0.3 & 0.1 \\ 0.3 & 0.7 \end{bmatrix} = \begin{bmatrix} \frac{5}{3} & \frac{5}{9} \\ \frac{5}{3} & \frac{35}{9} \end{bmatrix}.$$
$$\mathbf{x} = (I - C)^{-1}\mathbf{d} = \begin{bmatrix} \frac{5}{3}(22) + \frac{5}{9}(14) \\ \frac{5}{3}(22) + \frac{35}{9}(14) \end{bmatrix} = \begin{bmatrix} \frac{400}{9} \\ \frac{820}{9} \end{bmatrix} \approx \begin{bmatrix} 44.44 \\ 91.11 \end{bmatrix}.$$
