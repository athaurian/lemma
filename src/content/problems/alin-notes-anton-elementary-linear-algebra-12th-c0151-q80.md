---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

37. Let $T : R^2 \rightarrow R$ be the mapping $(a, b, c, d) \xrightarrow{T} \det\begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Is this a linear transformation? Justify your answer.

## Hint

A linear transformation needs $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and $T(k\mathbf{u}) = kT(\mathbf{u})$. Test the determinant map on simple matrices.

## Solution

No. The determinant is not additive or homogeneous as a function of the matrix entries. For example, with $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$,

$$T(2I) = \det\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 4, \qquad 2T(I) = 2\det(I) = 2,$$

so $T(2\mathbf{u}) \neq 2T(\mathbf{u})$. Also $T(I + I) = 4$ while $T(I) + T(I) = 2$, so additivity fails too. (The domain is also misprinted as $R^2$: the mapping takes four inputs, so the natural domain is $R^4$.)
