---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 176
question_label: "8.3 Exercise 21"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q176.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 491 / book p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Devise a method for using matrix multiplication to differentiate functions in the vector space $\operatorname{span}\{1, \sin(x), \cos(x), \sin(2x), \cos(2x)\}$. Use your method to find the derivative of $3 - 4\sin(x) + \sin(2x) + 5\cos(2x)$.

## Hint

Build the matrix of the derivative operator relative to the basis $B = \{1, \sin x, \cos x, \sin 2x, \cos 2x\}$ and multiply it by the coordinate vector.

## Solution

The derivative acts on the basis as
$$1 \mapsto 0, \quad \sin x \mapsto \cos x, \quad \cos x \mapsto -\sin x, \quad \sin 2x \mapsto 2\cos 2x, \quad \cos 2x \mapsto -2\sin 2x.$$
So with $B = \{1, \sin x, \cos x, \sin 2x, \cos 2x\}$ the matrix of $D$ is
$$[D]_{B} = \begin{bmatrix} 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & -1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & -2 \\ 0 & 0 & 0 & 2 & 0 \end{bmatrix},$$
and one differentiates a function by multiplying its coordinate vector by $[D]_{B}$.

For $f = 3 - 4\sin x + \sin 2x + 5\cos 2x$ the coordinate vector is $(3, -4, 0, 1, 5)^{T}$, and
$$[D]_{B}\begin{bmatrix} 3 \\ -4 \\ 0 \\ 1 \\ 5 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ -4 \\ -10 \\ 2 \end{bmatrix},$$
so $f'(x) = -4\cos x - 10\sin 2x + 2\cos 2x$.
