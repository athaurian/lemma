---
id: "alin-npc-lk-05-q07"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 7
question_label: "A7"
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $T_{1}: \mathbb{R}^{2} \to \mathbb{R}^{2}$ dan $T_{2}: \mathbb{R}^{2} \to \mathbb{R}^{2}$ merupakan operator linear di ruang Euclid, sebagai berikut:

$T_{1}$ adalah pencerminan terhadap sumbu-$x$ dan $T_{2}(x, y) = (2x, 5y)$

a. Tentukanlah $[T_{2} \circ T_{1}]^{-1}$

b. Apakah $T_{2} \circ T_{1} = T_{1} \circ T_{2}$?

## Hint

Write both operators as matrices, use $[T_{2} \circ T_{1}] = [T_{2}][T_{1}]$, and invert the product matrix. For (b) compare the two product orders.

## Solution

The standard matrices are
$$[T_{1}] = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \qquad [T_{2}] = \begin{bmatrix} 2 & 0 \\ 0 & 5 \end{bmatrix}.$$

**a.** Since $[T_{2} \circ T_{1}] = [T_{2}][T_{1}]$,
$$[T_{2} \circ T_{1}] = \begin{bmatrix} 2 & 0 \\ 0 & 5 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & -5 \end{bmatrix}.$$
A diagonal matrix is inverted entry by entry, so
$$[T_{2} \circ T_{1}]^{-1} = \begin{bmatrix} \frac{1}{2} & 0 \\ 0 & -\frac{1}{5} \end{bmatrix}.$$
Equivalently $(T_{2} \circ T_{1})(x,y) = (2x, -5y)$ and its inverse is $\left(\frac{x}{2}, -\frac{y}{5}\right)$.

**b.** Yes, for this pair.
$$[T_{1}][T_{2}] = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & 5 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & -5 \end{bmatrix} = [T_{2}][T_{1}].$$
The reason is that both matrices are diagonal, and diagonal matrices commute. Composition of linear maps is not commutative in general: for the projection $S(x,y) = (x,0)$ and the swap $R(x,y) = (y,x)$, one gets $S \circ R \neq R \circ S$.
