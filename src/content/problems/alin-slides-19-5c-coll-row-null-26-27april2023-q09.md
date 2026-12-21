---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 9
question_label: "Basis ruang kolom"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 35-36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "The slide prints EBT(B) = [[1,0,10,0],[0,1,0,1],[0,0,0,0]], but the reduction of B gives entry (1,4) = -1. The solution uses the correct value."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diketahui

$$B = \begin{bmatrix} 1 & 2 & 10 & 1 \\ 0 & 1 & 0 & 1 \\ 1 & 3 & 10 & 2 \end{bmatrix}, \qquad EBT(B) = \begin{bmatrix} 1 & 0 & 10 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

Tentukan:

- hubungan dependensi kolom-kolom $B$
- $\operatorname{Basis Coll}(EBT(B))$
- $\operatorname{Basis Coll}(B)$
- $\operatorname{Rank}(B)$
- $\operatorname{Nulitas}(B)$

## Hint

The pivot columns of $EBT(B)$ identify which columns of the original $B$ form a basis of its column space. The non-pivot columns give the dependency relations. Rank is the number of pivots and nullity is the number of columns minus rank.

## Solution

Write the columns of $B$ as $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3, \mathbf{c}_4$.

**Reduction.** Row-reducing $B$:

$$R_3 \leftarrow R_3 - R_1: \begin{bmatrix} 0 & 1 & 0 & 1 \end{bmatrix}, \qquad R_3 \leftarrow R_3 - R_2: \begin{bmatrix} 0 & 0 & 0 & 0 \end{bmatrix}, \qquad R_1 \leftarrow R_1 - 2R_2: \begin{bmatrix} 1 & 0 & 10 & -1 \end{bmatrix},$$

so the correct reduced form is

$$EBT(B) = \begin{bmatrix} 1 & 0 & 10 & -1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

The printed matrix on the slide has entry $(1,4)$ equal to $0$ instead of $-1$, which does not match $B$. The pivots are in columns $1$ and $2$.

**Dependency relations.** From the reduced columns $\mathbf{c}_1^{'} = (1, 0, 0)^{T}$, $\mathbf{c}_2^{'} = (0, 1, 0)^{T}$, $\mathbf{c}_3^{'} = (10, 0, 0)^{T} = 10\mathbf{c}_1^{'}$ and $\mathbf{c}_4^{'} = (-1, 1, 0)^{T} = -\mathbf{c}_1^{'} + \mathbf{c}_2^{'}$. Row operations preserve the linear relations among columns, hence

$$\mathbf{c}_3 = 10\mathbf{c}_1, \qquad \mathbf{c}_4 = -\mathbf{c}_1 + \mathbf{c}_2.$$

Indeed $(10, 0, 10)^{T} = 10(1, 0, 1)^{T}$ and $(1, 1, 2)^{T} = -(1, 0, 1)^{T} + (2, 1, 3)^{T}$.

**Basis of Coll(EBT(B)).** The pivot columns of $EBT(B)$ are the first two:

$$\operatorname{Basis Coll}(EBT(B)) = \left\{\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}\right\}.$$

**Basis of Coll(B).** The corresponding columns of the original $B$ form a basis:

$$\operatorname{Basis Coll}(B) = \{\mathbf{c}_1, \mathbf{c}_2\} = \left\{\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix}\right\}.$$

**Rank and nullity.** There are two pivots, so

$$\operatorname{Rank}(B) = 2, \qquad \operatorname{Nulitas}(B) = 4 - 2 = 2.$$

A basis of the null space is $\{(-10, 0, 1, 0)^{T}, (1, -1, 0, 1)^{T}\}$, which has two vectors, as the nullity predicts.
