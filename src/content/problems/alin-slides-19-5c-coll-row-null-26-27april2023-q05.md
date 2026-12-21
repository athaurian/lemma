---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 5
question_label: "Tentukan Row(A) dan Coll(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan $\operatorname{Row}(A)$ dan $\operatorname{Coll}(A)$ untuk:

a. $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

b. $B = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$

c. $C = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$

## Hint

$\operatorname{Row}(A)$ is the span of the rows of $A$ and $\operatorname{Coll}(A)$ the span of its columns. For a square matrix, a nonzero determinant means both spans fill $\mathbb{R}^{n}$.

## Solution

**a.** The rows and the columns of the identity are the standard vectors $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$, which span $\mathbb{R}^{3}$:

$$\operatorname{Row}(I_3) = \operatorname{Coll}(I_3) = \mathbb{R}^{3}.$$

**b.** Compute the determinant by expanding along the first row:

$$\det(B) = 1(1\cdot 0 - 0\cdot 0) - 1(1\cdot 0 - 0\cdot 1) + 1(1\cdot 0 - 1\cdot 1) = -1 \neq 0.$$

So $B$ is invertible and has rank $3$. Its three rows are independent vectors in $\mathbb{R}^{3}$, and so are its three columns, hence both span the whole space:

$$\operatorname{Row}(B) = \operatorname{Coll}(B) = \mathbb{R}^{3}.$$

**c.** The rows are $(1, 0, 0)$ and $(0, 1, 0)$ (the third row is zero), so

$$\operatorname{Row}(C) = \operatorname{span}\{(1, 0, 0), (0, 1, 0)\} = \{(a, b, 0) : a, b \in \mathbb{R}\}.$$

The columns are $(1, 0, 0)^{T}$, $(0, 1, 0)^{T}$, $(0, 0, 0)^{T}$, the same two vectors, so

$$\operatorname{Coll}(C) = \{(a, b, 0) : a, b \in \mathbb{R}\}.$$

Here $\operatorname{Row}(C) = \operatorname{Coll}(C) \neq \mathbb{R}^{3}$: the rank is $2$, not $3$.
