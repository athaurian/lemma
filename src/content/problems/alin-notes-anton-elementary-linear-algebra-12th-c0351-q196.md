---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 196
question_label: "6.3 Exercise 46"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q196.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 45–48, we obtained the column vectors of $Q$ by applying the Gram–Schmidt process to the column vectors of $A$. Find a $QR$-decomposition of the matrix $A$.

$$A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \\ 1 & 4 \end{bmatrix}, \quad Q = \begin{bmatrix} 1/\sqrt2 & -1/\sqrt3 \\ 0 & 1/\sqrt3 \\ 1/\sqrt2 & 1/\sqrt3 \end{bmatrix}$$

## Hint

Compute $R = Q^TA$.

## Solution

$$R = Q^TA = \begin{bmatrix} \sqrt2 & 3\sqrt2 \\ 0 & \sqrt3 \end{bmatrix},$$

since $R_{11} = \frac{1+0+1}{\sqrt2} = \sqrt2$, $R_{12} = \frac{2+0+4}{\sqrt2} = 3\sqrt2$, and $R_{22} = \frac{-2+1+4}{\sqrt3} = \sqrt3$. Hence

$$A = \begin{bmatrix} 1/\sqrt2 & -1/\sqrt3 \\ 0 & 1/\sqrt3 \\ 1/\sqrt2 & 1/\sqrt3 \end{bmatrix}\begin{bmatrix} \sqrt2 & 3\sqrt2 \\ 0 & \sqrt3 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q196.py` checks $A = QR$ and the triangular shape of $R$.
