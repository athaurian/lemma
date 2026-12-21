---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 10
question_label: "R3 dan R4 dan P3 dan M2x3"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 21)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The handwritten P3 example lists three expressions but the note beside it says the basis consists of 4 vectors; dim(P3) = 4 is correct."
---

## Problem

$R^3$ dan $R^4$ dan $P^3$ dan $M^{2\times3}$

Basis $\mathbb{R}^3$:

Basis $\mathbb{R}^4$:

## Hint

Two properties define a basis: the vectors are linearly independent, and they span the space. For the standard spaces the elementary vectors (or monomials, or matrix units) do both.

## Solution

For $\mathbb{R}^3$:

$$\{(1,0,0),(0,1,0),(0,0,1)\}.$$

The lecturer's handwritten alternative is $\{(1,0,0),(0,1,0),(0,0,2)\}$, also a basis: the three vectors are independent in a 3-dimensional space.

For $\mathbb{R}^4$:

$$\{(1,0,0,0),(0,1,0,0),(0,0,1,0),(0,0,0,1)\}.$$

For $P^3$: $\{1, x, x^2, x^3\}$, so $\dim(P^3) = 4$, as handwritten on the slide.

For $M^{2\times3}$: the six matrix units

$$\left\{\begin{pmatrix}1&0&0\\0&0&0\end{pmatrix}, \begin{pmatrix}0&1&0\\0&0&0\end{pmatrix}, \begin{pmatrix}0&0&1\\0&0&0\end{pmatrix}, \begin{pmatrix}0&0&0\\1&0&0\end{pmatrix}, \begin{pmatrix}0&0&0\\0&1&0\end{pmatrix}, \begin{pmatrix}0&0&0\\0&0&1\end{pmatrix}\right\},$$

so $\dim(M^{2\times3}) = 6$, as handwritten on the slide.
