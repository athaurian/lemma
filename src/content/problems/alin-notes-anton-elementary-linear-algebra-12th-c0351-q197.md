---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 197
question_label: "6.3 Exercise 47"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q197.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 45–48, we obtained the column vectors of $Q$ by applying the Gram–Schmidt process to the column vectors of $A$. Find a $QR$-decomposition of the matrix $A$.

$$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 1 & 2 & 0 \end{bmatrix}, \quad Q = \begin{bmatrix} 1/\sqrt2 & -1/\sqrt3 & 1/\sqrt6 \\ 0 & 1/\sqrt3 & 2/\sqrt6 \\ 1/\sqrt2 & 1/\sqrt3 & -1/\sqrt6 \end{bmatrix}$$

## Hint

Multiply $Q^T$ by $A$.

## Solution

$$R = Q^TA = \begin{bmatrix} \sqrt2 & \sqrt2 & \sqrt2 \\ 0 & \sqrt3 & -1/\sqrt3 \\ 0 & 0 & 4/\sqrt6 \end{bmatrix}.$$

Indeed $R_{13} = \frac{2+0+0}{\sqrt2} = \sqrt2$, $R_{23} = \frac{-2+1+0}{\sqrt3} = -\frac{1}{\sqrt3}$, and $R_{33} = \frac{2+2+0}{\sqrt6} = \frac{4}{\sqrt6}$. Hence $A = QR$ with these factors.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q197.py` checks $A = QR$ and the triangular shape of $R$.
