---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 183
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 240)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, determine whether the vectors span $\mathbb{R}^3$.

(a) $\mathbf{v}_1 = (2, 2, 2)$, $\mathbf{v}_2 = (0, 0, 3)$, $\mathbf{v}_3 = (0, 1, 1)$

(b) $\mathbf{v}_1 = (2, -1, 3)$, $\mathbf{v}_2 = (4, 1, 2)$, $\mathbf{v}_3 = (8, -1, 8)$

## Hint

The vectors span $\mathbb{R}^3$ exactly when the matrix with them as columns has rank $3$, that is, nonzero determinant.

## Solution

(a) $\det \begin{bmatrix} 2 & 0 & 0 \\ 2 & 0 & 1 \\ 2 & 3 & 1 \end{bmatrix} = 2(0 - 3) = -6 \neq 0$, so the vectors span $\mathbb{R}^3$.

(b) $\mathbf{v}_3 = 2\mathbf{v}_1 + \mathbf{v}_2$? Check: $2(2,-1,3) + (4,1,2) = (8,-1,8)$ yes. The three vectors lie in a plane (rank $2$), so they do not span $\mathbb{R}^3$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24):

7. a. The vectors span $\mathbb{R}^3$. b. The vectors do not span $\mathbb{R}^3$.
