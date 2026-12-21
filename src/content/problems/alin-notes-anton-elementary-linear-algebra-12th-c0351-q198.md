---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 198
question_label: "6.3 Exercise 48"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q198.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 45–48, we obtained the column vectors of $Q$ by applying the Gram–Schmidt process to the column vectors of $A$. Find a $QR$-decomposition of the matrix $A$.

$$A = \begin{bmatrix} 1 & 2 & 1 \\ 1 & 1 & 1 \\ 0 & 3 & 1 \end{bmatrix}, \quad Q = \begin{bmatrix} 1/\sqrt2 & \sqrt2/(2\sqrt{19}) & -3/\sqrt{19} \\ 1/\sqrt2 & -\sqrt2/(2\sqrt{19}) & 3/\sqrt{19} \\ 0 & 3\sqrt2/\sqrt{19} & 1/\sqrt{19} \end{bmatrix}$$

## Hint

$R = Q^TA$, and its entries below the diagonal vanish.

## Solution

$$R = Q^TA = \begin{bmatrix} \sqrt2 & 3/\sqrt2 & \sqrt2 \\ 0 & \sqrt{38}/2 & 6/\sqrt{38} \\ 0 & 0 & 1/\sqrt{19} \end{bmatrix}.$$

For example $R_{11} = \frac{1+1}{\sqrt2} = \sqrt2$, $R_{22} = \frac{2-1+9}{\sqrt{38}} = \frac{10}{\sqrt{38}} = \frac{\sqrt{38}}{2}$, and $R_{33} = \frac{-3+3+1}{\sqrt{19}} = \frac{1}{\sqrt{19}}$. Hence $A = QR$ with these factors.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q198.py` checks $A = QR$ and the triangular shape of $R$.
