---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 10
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 37)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the computed determinants as part of Contoh 6. The task sentence 'Hitung' makes the computation explicit and the printed values are moved to the solution."
---

## Problem

Contoh 6: Hitung determinan operator linear berikut.

a. $T$ proyeksi ortogonal pada sumbu-$x$ dengan matriks standard $[T] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.
b. Delatasi sebesar $k$ di $\mathbb{R}^2$ dengan matriks standard $\begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix}$.

## Hint

Use $\det(T) = \det([T])$ and expand the $2 \times 2$ determinant. For a diagonal matrix the determinant is the product of the diagonal entries.

## Solution

By definition $\det(T) = \det([T])$.

a. For the orthogonal projection onto the $x$-axis,

$$\det(T) = \det\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = 1 \cdot 0 - 0 \cdot 0 = 0.$$

This matches the geometry. The projection flattens the plane onto a line, so areas collapse to zero. The matrix is not invertible, and $0$ is an eigenvalue.

b. For the dilation by $k$,

$$\det\begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix} = k \cdot k - 0 \cdot 0 = k^2.$$

A dilation scales every area by $k^2$. It is invertible exactly when $k \neq 0$, and its eigenvalues are $k$ and $k$.
