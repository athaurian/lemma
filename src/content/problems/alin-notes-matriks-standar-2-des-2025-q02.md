---
id: "alin-notes-matriks-standar-2-des-2025-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Matriks Standar Operator Linear di Rn"
paper_slug: "alin-notes-matriks-standar-2-des-2025"
question_number: 2
question_label: "Delatasi dan kontraksi searah vektor"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-matriks-standar-2-des-2025-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Matriks standar 2 des 2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (annotated slides) from the Aljabar Linear course. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides; the deck is dated 3 Des 2025."
  - "The solution is handwritten on the slide and was transcribed from the page render. The slide spells the title 'Delatasi'."
---

## Problem

Tentukan $[T]$: Delatasi dan kontraksi searah vektor

$k$ nilai eigen dari $T$, setiap vektor tak nol di $\mathbb{R}^2$ adalah vektor eigen.

## Hint

A dilation or contraction along a vector sends every vector $\mathbf{v}$ to $k\mathbf{v}$ with the same factor $k$. Find the images of the standard basis vectors and place them as columns.

## Solution

Dilation ($k \ge 1$) and contraction ($0 \le k \le 1$) along a vector both multiply every vector by the same factor: $T(\mathbf{v}) = k\mathbf{v}$. Apply $T$ to the standard basis of $\mathbb{R}^2$:

$$T(\mathbf{e}_1) = T(1, 0) = (k, 0), \qquad T(\mathbf{e}_2) = T(0, 1) = (0, k).$$

These images are the columns of the standard matrix:

$$[T] = \begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix} = kI_2.$$

Since $T(\mathbf{v}) = k\mathbf{v}$, every nonzero vector is an eigenvector with eigenvalue $k$: the map stretches every direction uniformly and turns no vector.
