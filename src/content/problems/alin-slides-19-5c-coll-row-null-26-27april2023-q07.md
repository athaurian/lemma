---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 7
question_label: "Tentukan ruang baris, ruang null, ruang kolom A_i"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 23-27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Pages 23, 24 and 26 ask for the row, null and column spaces of the same four matrices, so they are one multi-part problem."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$A_1 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \quad A_3 = \begin{bmatrix} 1 & 10 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \quad A_4 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 10 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$

Tentukan:

a. $\operatorname{Row}(A_i)$ untuk setiap $i = 1, 2, 3, 4$

b. $\operatorname{Null}(A_i)$ untuk setiap $i = 1, 2, 3, 4$

c. $\operatorname{Coll}(A_i)$ untuk setiap $i = 1, 2, 3, 4$

## Hint

Row and null spaces are unchanged by elementary row operations, so reduce each matrix first. The column space is the span of the original columns, and it can change under row operations. For these matrices the rank is $2$, so the null space has dimension $3 - 2 = 1$.

## Solution

Each $A_i$ has two independent rows and two independent columns, so $\operatorname{rank}(A_i) = 2$ and $\operatorname{nulitas}(A_i) = 3 - 2 = 1$.

**a. Row spaces.** In every case the nonzero rows are $(1, 0, 0)$ and $(0, 1, 0)$, so

$$\operatorname{Row}(A_i) = \operatorname{span}\{(1, 0, 0), (0, 1, 0)\} = \{(a, b, 0) : a, b \in \mathbb{R}\}$$

for $i = 1, 2, 3, 4$. This is the invariance of the row space under row operations: all four matrices are row equivalent.

**b. Null spaces.** Solve $A_i\mathbf{x} = \mathbf{0}$ with $\mathbf{x} = (x, y, z)^{T}$. In each case the first two rows force $x = 0$ and $y = 0$ (for $A_3$: $x + 10y = 0$ and $y = 0$, for $A_4$: $x = 0$ and $10y = 0$), and the third row gives no condition on $z$. Hence

$$\operatorname{Null}(A_i) = \operatorname{span}\{(0, 0, 1)\} = \{(0, 0, t) : t \in \mathbb{R}\}$$

for $i = 1, 2, 3, 4$, again unchanged by row operations.

**c. Column spaces.** Here the answers differ, because row operations can change the column space. The columns of each matrix are:

- $A_1$: $(1, 0, 0)^{T}$, $(0, 1, 0)^{T}$, $\mathbf{0}$, so $\operatorname{Coll}(A_1) = \{(a, b, 0)\}$.
- $A_2$: $(1, 0, 0)^{T}$, $(0, 0, 1)^{T}$, $\mathbf{0}$, so $\operatorname{Coll}(A_2) = \{(a, 0, b)\}$.
- $A_3$: $(1, 0, 0)^{T}$, $(10, 1, 0)^{T}$, $\mathbf{0}$, so $\operatorname{Coll}(A_3) = \{(a, b, 0)\}$.
- $A_4$: $(1, 0, 0)^{T}$, $(0, 10, 0)^{T}$, $\mathbf{0}$, so $\operatorname{Coll}(A_4) = \{(a, b, 0)\}$.

Thus $\operatorname{Coll}(A_1) = \operatorname{Coll}(A_3) = \operatorname{Coll}(A_4) = \{(a, b, 0)\}$, but $\operatorname{Coll}(A_2) = \{(a, 0, b)\} \neq \operatorname{Coll}(A_1)$, although the four matrices are row equivalent. This is exactly why the column space must be read from the original matrix, not from its reduced form.
