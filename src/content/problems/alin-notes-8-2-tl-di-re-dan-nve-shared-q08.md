---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 8
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 20)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 7: TL di RE sebagai perkalian matriks

Sajikan $T(x)$ sebagai perkalian matriks:

$$T: \begin{bmatrix} a \\ b \end{bmatrix} \mapsto \begin{bmatrix} a + 2b \\ 0 \\ 2a - b \\ 4a \end{bmatrix}$$

## Hint

Write every output component as a row vector of coefficients of $a$ and $b$.

## Solution

Each component is a linear combination of $a$ and $b$:

$$T\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 1\cdot a + 2\cdot b \\ 0\cdot a + 0\cdot b \\ 2\cdot a + (-1)\cdot b \\ 4\cdot a + 0\cdot b \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 0 & 0 \\ 2 & -1 \\ 4 & 0 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix}.$$

So the standard matrix is

$$[T] = \begin{bmatrix} 1 & 2 \\ 0 & 0 \\ 2 & -1 \\ 4 & 0 \end{bmatrix},$$

a $4 \times 2$ matrix: four rows because the codomain is $\mathbb{R}^4$, two columns because the domain is $\mathbb{R}^2$.
