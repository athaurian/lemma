---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (pp. 5-6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The source PDF has a text layer, but its matrix rows are scrambled. Every matrix was read from a 200 dpi page render and cross-checked against the span dump."
---

## Problem

Pre-test

Jawablah pertanyaan berikut ini:

Diberikan matriks $A_{2\times2}$ dan vektor-vektor $\vec{u}$, $\vec{v}$, dan $\vec{w}$

$$A = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}, \quad \vec{u} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}, \quad \vec{v} = \begin{bmatrix} 1 \\ 4 \end{bmatrix}, \quad \vec{w} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}$$

Hitunglah $A\vec{u}$, $A\vec{w}$, $A\vec{v}$.

Manakah dari hasil kali tersebut yang hasilnya adalah vektor yang sejajar dengan vektor semula?

## Hint

Two vectors are parallel when one is a scalar multiple of the other. Compute each product and compare it with the vector it came from.

## Solution

Compute the three products.

$$A\vec{u} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 10 \\ 24 \end{bmatrix}, \quad A\vec{v} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 8 \end{bmatrix} = 2\vec{v}, \quad A\vec{w} = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 0 \\ 4 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \end{bmatrix} = 1\vec{w}.$$

- $A\vec{u} = (10, 24)$ is not parallel to $\vec{u} = (5, 4)$. If $A\vec{u} = k\vec{u}$, then $5k = 10$ gives $k = 2$, but then the second coordinate would be $8$, not $24$.
- $A\vec{v} = 2\vec{v}$, so $\vec{v}$ and $A\vec{v}$ are parallel, in the same direction.
- $A\vec{w} = 1\vec{w}$, so $\vec{w}$ and $A\vec{w}$ are parallel, in fact equal.

Hence $A\vec{v}$ and $A\vec{w}$ are the products that are parallel to the original vectors. The slide writes $A\vec{u} \ne k\vec{u}$ for every $k \in \mathbb{R}$ and marks $\vec{u}$ and $A\vec{u}$ as TIDAK sejajar.
