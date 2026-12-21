---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 198
question_label: "8.4 Exercise 16"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q198.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : M_{22} \to \mathbb{R}^{2}$ be the linear transformation given by
$$T\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = \begin{bmatrix} a+b+c \\ d \end{bmatrix},$$
and let $B$ be the standard basis for $M_{22}$, $B'$ the standard basis for $\mathbb{R}^{2}$, and
$$B'' = \left\{\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} -1 \\ 0 \end{bmatrix}\right\}.$$
a. Find $[T]_{B',B}$ and $[T]_{B'',B}$.

b. Compute $T\left(\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\right)$ using the three-step procedure that was illustrated in Example 2 for both matrices found in part (a).

c. Check the results obtained in part (b) by computing $T\left(\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\right)$ directly.

## Hint

Compute the images of the four standard basis matrices ($E_{11}$, $E_{12}$, and $E_{21}$ map to $(1,0)$, while $E_{22}$ maps to $(0,1)$), then change coordinates to $B''$.

## Solution

**a.**
$$[T]_{B',B} = \begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad [T]_{B'',B} = \begin{bmatrix} 0 & 0 & 0 & 1 \\ -1 & -1 & -1 & 1 \end{bmatrix}.$$

**b.** For $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, $[A]_B = (1,2,3,4)^{T}$.
Using $B'$: $[T(A)]_{B'} = (6,4)^{T}$, so $T(A) = (6,4)$.
Using $B''$: $[T(A)]_{B''} = (4,-2)^{T}$, and $T(A) = 4\begin{bmatrix} 1 \\ 1 \end{bmatrix} - 2\begin{bmatrix} -1 \\ 0 \end{bmatrix} = \begin{bmatrix} 6 \\ 4 \end{bmatrix}$, the same.

**c.** Directly, $T(A) = (1+2+3,\ 4) = (6,4)$, which agrees.
