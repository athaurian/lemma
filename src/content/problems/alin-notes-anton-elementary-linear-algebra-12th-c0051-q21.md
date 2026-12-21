---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q21.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
references:
  - kind: example
    label: "Example 5, Section 1.2"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 30
    excerpt: "Solve by Gauss-Jordan elimination: $x_1+3x_2-2x_3+2x_5=0$, $2x_1+6x_2-5x_3-2x_4+4x_5-3x_6=-1$, $5x_3+10x_4+15x_6=5$, $2x_1+6x_2+8x_4+4x_5+18x_6=6$. The general solution is $x_1=-3r-4s-2t$, $x_2=r$, $x_3=-2s$, $x_4=s$, $x_5=t$, $x_6=1/3$."
has_diagram: false
---

## Problem

For the linear system in Example 5 of Section 1.2, express the general solution that we obtained in that example as a linear combination of column vectors that contain only numerical entries. [Suggestion: Rewrite the general solution as a single column vector, then write that column vector as a sum of column vectors each of which contains at most one parameter, and then factor out the parameters.]

## Hint

Split the general solution vector into the parameter terms plus the constant term, then factor each parameter out of its term.

## Solution

The general solution is $x_1=-3r-4s-2t$, $x_2=r$, $x_3=-2s$, $x_4=s$, $x_5=t$, $x_6=1/3$. As one column vector,
$$\mathbf{x}=\begin{bmatrix}-3r-4s-2t\\r\\-2s\\s\\t\\1/3\end{bmatrix}=r\begin{bmatrix}-3\\1\\0\\0\\0\\0\end{bmatrix}+s\begin{bmatrix}-4\\0\\-2\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}-2\\0\\0\\0\\1\\0\end{bmatrix}+\begin{bmatrix}0\\0\\0\\0\\0\\1/3\end{bmatrix}.$$
