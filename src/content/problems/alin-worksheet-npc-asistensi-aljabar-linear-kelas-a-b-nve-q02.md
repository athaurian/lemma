---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 2
question_label: "02"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 8)"
---

## Problem

Dua vektor eigen dari $A$ saling bebas linear, maka kedua vektor tersebut berasal dari ruang eigen berbeda.

## Hint

An eigenspace can have dimension larger than one. Look for a matrix whose eigenspace is already two dimensional.

## Solution

**Salah** (false). Two linearly independent eigenvectors may come from the same eigenspace.

Take $A = 3I = \begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$. Its characteristic polynomial is $(3-\lambda)^2$, hence $\lambda = 3$ is the only eigenvalue, with algebraic multiplicity 2. Since $A - 3I$ is the zero matrix, $E_3 = \mathrm{Null}(A - 3I) = \mathbb{R}^2$, and the geometric multiplicity is also 2. The vectors

$$v_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad v_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

are eigenvectors for the same eigenvalue $\lambda = 3$ and are linearly independent, yet both lie in the single eigenspace $\mathbb{R}^2$.

The converse is true as well: eigenvectors belonging to different eigenvalues are always linearly independent (see NO 12).
