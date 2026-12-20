---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 2
question_label: "Latihan Soal 2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-8-aljabar-linear-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
---

## Problem

Diberikan matriks $A$ sebagai berikut:

$$A = \begin{pmatrix} 3 & -2 & 0 \\ -2 & 3 & 0 \\ 0 & 0 & 5 \end{pmatrix}$$

1) Tentukan semua **nilai eigen** dari matriks $A$

2) Untuk setiap nilai eigen, tentukan **vektor eigen, ruang eigen, basis ruang eigen, dan dimensi ruang eigen**nya

3) Untuk setiap nilai eigen, **multiplisitas aljabar dan multiplisitas geometrinya**

## Hint

The matrix is block triangular, so its eigenvalues come from the $2 \times 2$ block and the single entry $5$. For each eigenvalue solve $(A - \lambda I)x = 0$ and count the free variables to get the geometric multiplicity.

## Solution

Expand the determinant along the third row, or use the block structure:

$$\det(\lambda I - A) = \left( (\lambda - 3)^2 - 4 \right)(\lambda - 5) = (\lambda - 5)(\lambda - 1)(\lambda - 5) = (\lambda - 5)^2(\lambda - 1).$$

So the eigenvalues are $\lambda = 5$ (algebraic multiplicity 2) and $\lambda = 1$ (algebraic multiplicity 1).

**For $\lambda = 5$:** solve $(A - 5I)x = 0$:

$$A - 5I = \begin{pmatrix} -2 & -2 & 0 \\ -2 & -2 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad x_1 + x_2 = 0.$$

With $x_2 = s$ and $x_3 = t$ free, $x_1 = -s$, so

$$x = s\begin{pmatrix} -1 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}.$$

- Eigenspace: $E(5) = \left\{ s\begin{pmatrix} -1 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} : s, t \in \mathbb{R} \right\}$.
- Basis of the eigenspace: $\left\{ \begin{pmatrix} -1 \\ 1 \\ 0 \end{pmatrix}, \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix} \right\}$.
- Dimension: $\dim E(5) = 2$.

**For $\lambda = 1$:** solve $(A - I)x = 0$:

$$A - I = \begin{pmatrix} 2 & -2 & 0 \\ -2 & 2 & 0 \\ 0 & 0 & 4 \end{pmatrix}, \qquad x_1 = x_2, \quad x_3 = 0.$$

So $x = t\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$.

- Eigenspace: $E(1) = \left\{ t\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} : t \in \mathbb{R} \right\}$.
- Basis of the eigenspace: $\left\{ \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} \right\}$.
- Dimension: $\dim E(1) = 1$.

**Multiplicities.**

| Eigenvalue | Algebraic multiplicity | Geometric multiplicity |
| --- | --- | --- |
| $\lambda = 5$ | 2 | $\dim E(5) = 2$ |
| $\lambda = 1$ | 1 | $\dim E(1) = 1$ |