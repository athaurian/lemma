---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 195
question_label: "6.3 Exercise 45"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q195.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 45–48, we obtained the column vectors of $Q$ by applying the Gram–Schmidt process to the column vectors of $A$. Find a $QR$-decomposition of the matrix $A$.

$$A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}, \quad Q = \begin{bmatrix} 1/\sqrt5 & -2/\sqrt5 \\ 2/\sqrt5 & 1/\sqrt5 \end{bmatrix}$$

## Hint

For $A = QR$ with $Q$ having orthonormal columns, $R = Q^TA$.

## Solution

$$R = Q^TA = \begin{bmatrix} 1/\sqrt5 & 2/\sqrt5 \\ -2/\sqrt5 & 1/\sqrt5 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix} = \begin{bmatrix} \sqrt5 & \sqrt5 \\ 0 & \sqrt5 \end{bmatrix}.$$

So

$$A = \begin{bmatrix} 1/\sqrt5 & -2/\sqrt5 \\ 2/\sqrt5 & 1/\sqrt5 \end{bmatrix}\begin{bmatrix} \sqrt5 & \sqrt5 \\ 0 & \sqrt5 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q195.py` checks $A = QR$ and the triangular shape of $R$.
