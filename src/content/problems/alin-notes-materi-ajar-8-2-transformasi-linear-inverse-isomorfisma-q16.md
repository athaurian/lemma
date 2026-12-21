---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 16
question_label: "Contoh 18"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 31)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 18: dua matriks similar

Matriks $A$ dan $D$ berikut ini saling similar.

$$A = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}, \qquad P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}.$$

Hitung $P^{-1}AP$ dan tunjukkan bahwa hasilnya adalah matriks diagonal $D = \begin{bmatrix} 2 & 0 \\ 0 & -1 \end{bmatrix}$. Apa yang dapat disimpulkan tentang $A$?

## Hint

Check $P P^{-1} = I$ first, then multiply in the order $P^{-1}A$ followed by $P$. The diagonal entries of the result are the eigenvalues of $A$.

## Solution

The printed matrices are inverse to each other:

$$P P^{-1} = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

Then

$$P^{-1}A = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}\begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix} = \begin{bmatrix} 2 & -2 \\ 1 & -2 \end{bmatrix},$$

and

$$P^{-1}AP = \begin{bmatrix} 2 & -2 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & -1 \end{bmatrix} = D.$$

Since $A$ is similar to the diagonal matrix $D$, $A$ can be diagonalized, and its eigenvalues are the diagonal entries of $D$, namely $2$ and $-1$. The columns of $P$ are corresponding eigenvectors.
