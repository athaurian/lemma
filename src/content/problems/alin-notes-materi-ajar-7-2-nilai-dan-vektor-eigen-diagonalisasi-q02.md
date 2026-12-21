---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 2:

$$A = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}, \qquad P = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$$

Tentukan $P^{-1}AP$. Apakah hasilnya matriks diagonal, dan apa artinya bagi $A$ dan $P$?

## Hint

Multiply in the order the product is written: first $P^{-1}A$, then the result by $P$. A diagonal result means the columns of $P$ are eigenvectors of $A$.

## Solution

First

$$P^{-1}A = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix} = \begin{pmatrix} 5-3 & -6+4 \\ -5+6 & 6-8 \end{pmatrix} = \begin{pmatrix} 2 & -2 \\ 1 & -2 \end{pmatrix}.$$

Then

$$P^{-1}AP = \begin{pmatrix} 2 & -2 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 4-2 & 2-2 \\ 2-2 & 1-2 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}.$$

The result is the diagonal matrix $D = \operatorname{diag}(2, -1)$, so $A$ dapat didiagonalkan and $P$ is a matrix that diagonalizes $A$. The diagonal entries are the eigenvalues of $A$, and the columns of $P$ are corresponding eigenvectors:

$$A\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 2 \end{pmatrix} = 2\begin{pmatrix} 2 \\ 1 \end{pmatrix}, \qquad A\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} -1 \\ -1 \end{pmatrix} = -1\begin{pmatrix} 1 \\ 1 \end{pmatrix}.$$
