---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 5
question_label: "05"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 11-16)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks 3x3:

$$A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix}$$

a. Tentukan semua nilai eigen dari matriks A

b. Untuk setiap nilai eigen, tunjukkan basis eigennya

c. Bentuk matriks D

d. Bentuk matriks P nya

## Hint

For part a, solve $\det(A - \lambda I) = 0$. For part b, solve $(A - \lambda I)\mathbf{x} = \mathbf{0}$ separately for each eigenvalue. Parts c and d collect the eigenvalues and the basis vectors.

## Solution

**a.** Expand along the second column:
$$\det(A - \lambda I) = (1 - \lambda)\det\begin{pmatrix} 1 - \lambda & 0 \\ 1 & 2 - \lambda \end{pmatrix} = (1 - \lambda)^2(2 - \lambda).$$
The eigenvalues are $\lambda_1 = 1$ (algebraic multiplicity 2) and $\lambda_2 = 2$.

**b.** For $\lambda = 1$:
$$A - I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix}.$$
The only constraint is $x + z = 0$, so $z = -x$ and $y$ is free:
$$E_1 = \{(x, y, -x)\} = \operatorname{span}\{(1,0,-1), (0,1,0)\}.$$
A basis is $v_1 = (1,0,-1)$ and $v_2 = (0,1,0)$. The geometric multiplicity is 2, equal to the algebraic multiplicity.

For $\lambda = 2$:
$$A - 2I = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \end{pmatrix}.$$
The equations give $x = 0$ and $y = 0$, while $z$ is free:
$$E_2 = \{(0,0,z)\} = \operatorname{span}\{(0,0,1)\}.$$
A basis is $v_3 = (0,0,1)$.

**c.** With the eigenvalues ordered as $1, 1, 2$:
$$D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix} = \operatorname{diag}(1,1,2).$$

**d.** Place the corresponding eigenvectors as columns:
$$P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}.$$
Then $A = PDP^{-1}$. Equivalently $AP = PD$, because $Av_1 = v_1$ and $Av_2 = v_2$, while $Av_3 = 2v_3$.