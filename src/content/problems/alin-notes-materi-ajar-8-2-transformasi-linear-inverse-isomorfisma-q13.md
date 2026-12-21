---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 13
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 27)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide draws the correspondence as two houses joined by a tilde. The figure is described in the solution instead of being embedded."
  - "Two different slides are labelled Contoh 17. This one is the isomorphism example on p. 27."
---

## Problem

Contoh 17: Isomorfisma

$T: M_{2 \times 3} \to \mathbb{R}^6$ didefinisikan oleh

$$T\begin{bmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{bmatrix} = (a_1, a_2, a_3, b_1, b_2, b_3).$$

Tunjukkan bahwa $T$ isomorfisma, sehingga $M_{2 \times 3}$ isomorfis dengan $\mathbb{R}^6$.

## Hint

The map reads the matrix row by row. Check linearity, then show that only the zero matrix maps to the zero vector, and that every 6-tuple comes from some matrix.

## Solution

Linearity: for matrices $M = \begin{bmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{bmatrix}$ and $N = \begin{bmatrix} a'_1 & a'_2 & a'_3 \\ b'_1 & b'_2 & b'_3 \end{bmatrix}$ and a scalar $k$,

$$T(M + kN) = (a_1 + ka'_1, a_2 + ka'_2, a_3 + ka'_3, b_1 + kb'_1, b_2 + kb'_2, b_3 + kb'_3) = T(M) + k\,T(N).$$

One-to-one: if $T(M) = (0,0,0,0,0,0)$, then each entry of $M$ is zero, so $M$ is the zero matrix.

Onto: given $(u_1, u_2, u_3, u_4, u_5, u_6) \in \mathbb{R}^6$, take

$$M = \begin{bmatrix} u_1 & u_2 & u_3 \\ u_4 & u_5 & u_6 \end{bmatrix},$$

then $T(M) = (u_1, u_2, u_3, u_4, u_5, u_6)$.

The inverse regroups the six coordinates into two rows of three,

$$T^{-1}(u_1, u_2, u_3, u_4, u_5, u_6) = \begin{bmatrix} u_1 & u_2 & u_3 \\ u_4 & u_5 & u_6 \end{bmatrix}.$$

Both spaces have dimension 6, so $T$ is an isomorphism and $M_{2 \times 3} \cong \mathbb{R}^6$.
