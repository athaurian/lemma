---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–6, use matrix inversion to find the production vector $\mathbf{x}$ that meets the demand $\mathbf{d}$ for the consumption matrix $C$.
$$C = \begin{bmatrix} 0.1 & 0.3 \\ 0.5 & 0.4 \end{bmatrix}, \qquad \mathbf{d} = \begin{bmatrix} 50 \\ 60 \end{bmatrix}$$

## Hint

Compute $(I - C)^{-1}$ and then $\mathbf{x} = (I - C)^{-1}\mathbf{d}$.

## Solution

$$I - C = \begin{bmatrix} 0.9 & -0.3 \\ -0.5 & 0.6 \end{bmatrix}, \qquad \det(I - C) = 0.54 - 0.15 = 0.39 = \frac{39}{100}.$$
$$(I - C)^{-1} = \frac{100}{39}\begin{bmatrix} 0.6 & 0.3 \\ 0.5 & 0.9 \end{bmatrix} = \begin{bmatrix} \frac{20}{13} & \frac{10}{13} \\ \frac{50}{39} & \frac{30}{13} \end{bmatrix}.$$
$$\mathbf{x} = (I - C)^{-1}\mathbf{d} = \begin{bmatrix} \frac{20}{13}(50) + \frac{10}{13}(60) \\ \frac{50}{39}(50) + \frac{30}{13}(60) \end{bmatrix} = \begin{bmatrix} \frac{1600}{13} \\ \frac{7900}{39} \end{bmatrix} \approx \begin{bmatrix} 123.08 \\ 202.56 \end{bmatrix}.$$
