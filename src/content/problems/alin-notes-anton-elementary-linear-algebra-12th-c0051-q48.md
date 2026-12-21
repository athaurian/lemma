---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

9. Find the inverse of
$$\begin{bmatrix}\tfrac12(e^x+e^{-x})&\tfrac12(e^x-e^{-x})\\\tfrac12(e^x-e^{-x})&\tfrac12(e^x+e^{-x})\end{bmatrix}$$

## Hint

Recognize $\cosh x=\tfrac12(e^x+e^{-x})$ and $\sinh x=\tfrac12(e^x-e^{-x})$, and use $\cosh^2x-\sinh^2x=1$.

## Solution

The matrix is $\begin{bmatrix}\cosh x&\sinh x\\\sinh x&\cosh x\end{bmatrix}$, whose determinant is $\cosh^2x-\sinh^2x=1$. Thus its inverse is
$$\begin{bmatrix}\cosh x&-\sinh x\\-\sinh x&\cosh x\end{bmatrix}=\begin{bmatrix}\tfrac12(e^x+e^{-x})&-\tfrac12(e^x-e^{-x})\\-\tfrac12(e^x-e^{-x})&\tfrac12(e^x+e^{-x})\end{bmatrix}.$$
