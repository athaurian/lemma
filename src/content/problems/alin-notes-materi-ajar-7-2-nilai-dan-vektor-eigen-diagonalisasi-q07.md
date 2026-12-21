---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 7
question_label: "Contoh 3: mendiagonalkan matriks"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The procedure line prints PAP^{-1} = D, but the slide itself computes P^{-1}AP = D."
---

## Problem

Contoh 3: mendiagonalkan matriks

Diberikan matriks $A_{n \times n}$. Akan dicari $P$ sedemikian hingga $PAP^{-1} = D$.

$$A = \begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}$$

Prosedur

1. Tentukan 2 vektor eigen $A$ yang bebas linier. Pertama kita tentukan nilai-nilai eigennya yaitu $\lambda_1 = 2$ dan $\lambda_2 = -1$ (telah dihitung sebelumnya). Tentukan vektor eigen bersesuaian dengan nilai eigen, dengan menyelesaikan spl $(A - \lambda I)x = 0$.
2. Dibentuk matriks $P$ yang kolom-kolomnya adalah vektor-vektor eigen di atas.
3. Matriks $D = P^{-1}AP$ adalah matriks diagonal yang entri diagonal utamanya adalah $\lambda_1$, $\lambda_2$ berturut-turut.

## Hint

For each eigenvalue solve the homogeneous system $(A - \lambda I)\mathbf{x} = \mathbf{0}$ by row reduction. The eigenvectors you get become the columns of $P$, and then compute $P^{-1}AP$.

## Solution

The eigenvalues were found earlier from the characteristic equation:

$$\det(A - \lambda I) = \det\begin{pmatrix} 5 - \lambda & -6 \\ 3 & -4 - \lambda \end{pmatrix} = (5-\lambda)(-4-\lambda) + 18 = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1),$$

so $\lambda_1 = 2$ and $\lambda_2 = -1$.

For $\lambda_1 = 2$:

$$A - 2I = \begin{pmatrix} 3 & -6 \\ 3 & -6 \end{pmatrix} \longrightarrow \begin{pmatrix} 1 & -2 \\ 0 & 0 \end{pmatrix},$$

so $x_1 = 2x_2$ and $\mathbf{p}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

For $\lambda_2 = -1$:

$$A + I = \begin{pmatrix} 6 & -6 \\ 3 & -3 \end{pmatrix} \longrightarrow \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix},$$

so $x_1 = x_2$ and $\mathbf{p}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$.

The two eigenvectors are linearly independent, so

$$P = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix},$$

and

$$D = P^{-1}AP = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 5 & -6 \\ 3 & -4 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}.$$

[Verification Note: the procedure line prints $PAP^{-1} = D$, but the product computed on the slide and here is $P^{-1}AP = D$. Since $P^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ is the inverse of $P$, the printed order is a typo.]
