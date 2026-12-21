---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 17
question_label: "Ruang baris, kolom, null matriks persegi"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 60-61)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

$A$ berordo $n \times n$. $\operatorname{Null}(A)$, $\operatorname{Col}(A)$ dan $\operatorname{Row}(A)$ subruang $\mathbb{R}^{n}$.

Lengkapi:

- Jika $A$ mempunyai inverse: $\ldots$
- Jika $A$ tidak mempunyai inverse: $\ldots$

Ilustrasi:

$$B = \begin{bmatrix} 1 & 2 & 3 \\ 6 & 1 & 5 \\ 2 & 1 & 4 \end{bmatrix}, \qquad ebt(B) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad A_{n \times n} \text{ mempunyai inverse}.$$

## Hint

For a square matrix, invertibility is equivalent to having $n$ pivots. Relate the pivots to the dimensions of the row, column and null spaces, and compute $\det(B)$ to decide which case the illustration belongs to.

## Solution

Let $A$ be $n \times n$ with rank $r$.

**If $A$ has an inverse.** Then $r = n$ and

- $\operatorname{Row}(A) = \mathbb{R}^{n}$, because the $n$ rows are independent in $\mathbb{R}^{n}$.
- $\operatorname{Col}(A) = \mathbb{R}^{n}$, because the $n$ columns are independent in $\mathbb{R}^{n}$.
- $\operatorname{Null}(A) = \{\mathbf{0}\}$, because $A\mathbf{x} = \mathbf{0}$ implies $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$.
- $\operatorname{rank}(A) = n$ and $\operatorname{nulitas}(A) = 0$, and $\det(A) \neq 0$.

**If $A$ has no inverse.** Then $r < n$ and

- $\operatorname{Row}(A)$ and $\operatorname{Col}(A)$ are proper subspaces of $\mathbb{R}^{n}$ of dimension $r$ (for example $r = n - 1$ when exactly one row of the reduced form is zero).
- $\operatorname{Null}(A) \neq \{\mathbf{0}\}$: its dimension is $n - r \ge 1$, so $A\mathbf{x} = \mathbf{0}$ has nontrivial solutions.
- $\det(A) = 0$.

**The illustration.** Expanding the determinant,

$$\det(B) = 1(1\cdot 4 - 5\cdot 1) - 2(6\cdot 4 - 5\cdot 2) + 3(6\cdot 1 - 1\cdot 2) = -1 - 28 + 12 = -17 \neq 0,$$

so $B$ is invertible and $ebt(B) = I_3$. Therefore

$$\operatorname{Row}(B) = \operatorname{Col}(B) = \mathbb{R}^{3}, \qquad \operatorname{Null}(B) = \{\mathbf{0}\}, \qquad \operatorname{rank}(B) = 3, \quad \operatorname{nulitas}(B) = 0.$$
