---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 12
question_label: "Latihan Soal 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-8-aljabar-linear-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 34)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
---

## Problem

Consider matrix $A = \begin{bmatrix} 2 & 0 & 5 \\ 0 & 3 & 0 \\ 0 & 0 & 2 \end{bmatrix}$

a. Determine the eigen values of A

b. Determine the eigenspaces of A

c. Determine the algebraic and geometric multiplicity of A

d. Determine whether A is diagonalizable. If yes, calculate P and D. If no, explain why.

## Hint

$A$ is upper triangular, so its eigenvalues are its diagonal entries. For each eigenvalue solve $(A - \lambda I)x = 0$, and compare the dimensions of the eigenspaces with the algebraic multiplicities.

## Solution

**a. Eigenvalues.** $A$ is upper triangular, so its eigenvalues are its diagonal entries and

$$\det(\lambda I - A) = (\lambda - 2)(\lambda - 3)(\lambda - 2) = (\lambda - 2)^2(\lambda - 3).$$

The eigenvalues are $\lambda = 2$ and $\lambda = 3$.

**b. Eigenspaces.**

For $\lambda = 2$:

$$A - 2I = \begin{bmatrix} 0 & 0 & 5 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad 5x_3 = 0, \quad x_2 = 0,$$

with $x_1$ free. So

$$E_2 = \operatorname{Null}(A - 2I) = \left\{ t\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} : t \in \mathbb{R} \right\}.$$

For $\lambda = 3$:

$$A - 3I = \begin{bmatrix} -1 & 0 & 5 \\ 0 & 0 & 0 \\ 0 & 0 & -1 \end{bmatrix}, \qquad -x_1 + 5x_3 = 0, \quad -x_3 = 0,$$

with $x_2$ free. The first two equations give $x_3 = 0$ and $x_1 = 0$, so

$$E_3 = \operatorname{Null}(A - 3I) = \left\{ m\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} : m \in \mathbb{R} \right\}.$$

**c. Multiplicities.**

| Eigenvalue | Algebraic multiplicity | Geometric multiplicity |
| --- | --- | --- |
| $\lambda = 2$ | 2 | $\dim E_2 = 1$ |
| $\lambda = 3$ | 1 | $\dim E_3 = 1$ |

**d. Diagonalizability.** $A$ is not diagonalizable. A $3 \times 3$ matrix is diagonalizable exactly when the geometric multiplicities add up to 3, but here they add up to $1 + 1 = 2$. Equivalently, for $\lambda = 2$ the algebraic multiplicity is 2 while the geometric multiplicity is 1. Since $A$ is not diagonalizable, the matrices $P$ and $D$ do not exist.