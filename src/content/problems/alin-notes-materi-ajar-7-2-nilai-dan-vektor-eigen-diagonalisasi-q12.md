---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 12
question_label: "Contoh 18"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 18: dua matriks similar

Matriks $A$ dan $D$ berikut ini saling similar.

$$A = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}, \qquad P = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$$

Tunjukkan bahwa $A$ similar dengan matriks diagonal $D$, yaitu

$$P^{-1}AP = D = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}.$$

## Hint

Compute $P^{-1}AP$ in two steps, $P^{-1}A$ first and then the result times $P$. A diagonal result means the columns of $P$ are eigenvectors of $A$.

## Solution

$$P^{-1}A = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix} = \begin{pmatrix} 2 & -2 \\ 1 & -2 \end{pmatrix},$$

$$P^{-1}AP = \begin{pmatrix} 2 & -2 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix} = D.$$

So $A$ is similar to the diagonal matrix $D$, which is exactly the statement that $A$ dapat didiagonalkan menjadi $D$. The columns of $P$ are the eigenvectors:

$$A\begin{pmatrix} 2 \\ 1 \end{pmatrix} = 2\begin{pmatrix} 2 \\ 1 \end{pmatrix}, \qquad A\begin{pmatrix} 1 \\ 1 \end{pmatrix} = -1\begin{pmatrix} 1 \\ 1 \end{pmatrix}.$$
