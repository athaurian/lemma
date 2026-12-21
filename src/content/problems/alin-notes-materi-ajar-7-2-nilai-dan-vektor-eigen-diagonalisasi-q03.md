---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 3
question_label: "Contoh: diagonalisasi matriks 3x3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed P^{-1} has (3,3) entry 1, but the inverse of the printed P has -1 there. P^{-1}AP = D holds only with the corrected entry."
---

## Problem

Contoh:

Diberikan matriks

$$A = \begin{pmatrix} 0 & 0 & -2 \\ 1 & 2 & 1 \\ 1 & 0 & 3 \end{pmatrix}$$

Terdapat matriks $P$, $P^{-1}$ dan $D$:

$$P = \begin{pmatrix} -1 & 0 & -2 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 0 & 2 \\ 1 & 1 & 1 \\ -1 & 0 & 1 \end{pmatrix}, \qquad D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

Tunjukkan bahwa $P^{-1}AP = D$, sehingga $A$ dapat didiagonalkan dan $P$ mendiagonalkan $A$.

## Hint

The inverse of a $3 \times 3$ matrix can be checked by multiplying it with the matrix: $P P^{-1}$ must be the identity. Then compute the two matrix products $P^{-1}A$ and $(P^{-1}A)P$.

## Solution

First check the printed inverse. With

$$P = \begin{pmatrix} -1 & 0 & -2 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}, \qquad \det(P) = 1,$$

the true inverse is

$$P^{-1} = \begin{pmatrix} 1 & 0 & 2 \\ 1 & 1 & 1 \\ -1 & 0 & -1 \end{pmatrix},$$

so the printed $(3,3)$ entry $1$ is a misprint for $-1$: indeed

$$\begin{pmatrix} -1 & 0 & -2 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 2 \\ 1 & 1 & 1 \\ -1 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 & -4 \\ 0 & 1 & 2 \\ 0 & 0 & 3 \end{pmatrix} \neq I.$$

With the corrected inverse,

$$P^{-1}A = \begin{pmatrix} 1 & 0 & 2 \\ 1 & 1 & 1 \\ -1 & 0 & -1 \end{pmatrix}\begin{pmatrix} 0 & 0 & -2 \\ 1 & 2 & 1 \\ 1 & 0 & 3 \end{pmatrix} = \begin{pmatrix} 2 & 0 & 4 \\ 2 & 2 & 2 \\ -1 & 0 & -1 \end{pmatrix},$$

and

$$P^{-1}AP = \begin{pmatrix} 2 & 0 & 4 \\ 2 & 2 & 2 \\ -1 & 0 & -1 \end{pmatrix}\begin{pmatrix} -1 & 0 & -2 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix} = D.$$

[Verification Note: with the printed $P^{-1}$, the product equals $\begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 4 & 0 & 3 \end{pmatrix}$ instead. The printed inverse is wrong at the $(3,3)$ entry.]

The eigenvalues of $A$ are $2$ (twice) and $1$, and each column of $P$ is an eigenvector for the matching diagonal entry of $D$:

$$A\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix} = 2\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}, \qquad A\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = 2\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}, \qquad A\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix} = 1\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}.$$
