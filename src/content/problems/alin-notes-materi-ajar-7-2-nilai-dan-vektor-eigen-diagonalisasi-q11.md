---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 11
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 27)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 17:

$$A = \begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}, \qquad P = \begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}$$

Tunjukkan bahwa $A = PBP^{-1}$, sehingga $A$ dan $B$ similar.

## Hint

Two matrices are similar when one is obtained from the other by an invertible change of basis, $B = P^{-1}AP$. Here the diagonal $P$ rescales each coordinate, so check the product entry by entry.

## Solution

Since $P$ is diagonal, $P^{-1}$ is obtained by inverting the diagonal entries, which matches the printed $\begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}$. Compute

$$PBP^{-1} = \begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}.$$

First

$$\begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 4 & 4 \\ 4 & 6 \end{bmatrix},$$

then

$$\begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix}\begin{bmatrix} 4 & 4 \\ 4 & 6 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix} = A.$$

So $A = PBP^{-1}$, equivalently $B = P^{-1}AP$, and $A$ dan $B$ similar. As a consistency check, similar matrices share determinant and trace:

$$\det(A) = 3 - 2 = 1 = \det(B), \qquad \operatorname{trace}(A) = 4 = \operatorname{trace}(B).$$
