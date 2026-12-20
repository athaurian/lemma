---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 1
question_label: "Latihan Soal 1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-8-aljabar-linear-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
---

## Problem

Diberikan matriks $A$ sebagai berikut:

$$A = \begin{pmatrix} 4 & 2 \\ 3 & 3 \end{pmatrix}$$

1) Tentukan semua **nilai eigen** dari matriks $A$

2) Untuk setiap nilai eigen, tentukan **vektor eigen, ruang eigen, basis ruang eigen, dan dimensi ruang eigen**nya

3) Untuk setiap nilai eigen, **multiplisitas aljabar dan multiplisitas geometrinya**

## Hint

Eigenvalues are the roots of the characteristic polynomial. For each root $\lambda$, solve the homogeneous system $(A - \lambda I)x = 0$: its nonzero solutions are the eigenvectors and its null space is the eigenspace.

## Solution

Compute the characteristic polynomial:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & -2 \\ -3 & \lambda - 3 \end{vmatrix} = (\lambda - 4)(\lambda - 3) - 6 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1).$$

So the eigenvalues are $\lambda_1 = 6$ and $\lambda_2 = 1$.

**For $\lambda = 6$:** solve $(A - 6I)x = 0$:

$$\begin{pmatrix} -2 & 2 \\ 3 & -3 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$

Both rows reduce to $x_1 = x_2$, so $x = t\begin{pmatrix} 1 \\ 1 \end{pmatrix}$.

- Eigenvectors: $t\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ with $t \neq 0$.
- Eigenspace: $E(6) = \left\{ t\begin{pmatrix} 1 \\ 1 \end{pmatrix} : t \in \mathbb{R} \right\}$.
- Basis of the eigenspace: $\left\{ \begin{pmatrix} 1 \\ 1 \end{pmatrix} \right\}$.
- Dimension: $\dim E(6) = 1$.

**For $\lambda = 1$:** solve $(A - I)x = 0$:

$$\begin{pmatrix} 3 & 2 \\ 3 & 2 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$

The single equation $3x_1 + 2x_2 = 0$ gives $x_1 = -\frac{2}{3}x_2$, so with $x_2 = 3t$, $x = t\begin{pmatrix} -2 \\ 3 \end{pmatrix}$.

- Eigenvectors: $t\begin{pmatrix} -2 \\ 3 \end{pmatrix}$ with $t \neq 0$.
- Eigenspace: $E(1) = \left\{ t\begin{pmatrix} -2 \\ 3 \end{pmatrix} : t \in \mathbb{R} \right\}$.
- Basis of the eigenspace: $\left\{ \begin{pmatrix} -2 \\ 3 \end{pmatrix} \right\}$.
- Dimension: $\dim E(1) = 1$.

**Multiplicities.**

| Eigenvalue | Algebraic multiplicity | Geometric multiplicity |
| --- | --- | --- |
| $\lambda = 6$ | 1 | $\dim E(6) = 1$ |
| $\lambda = 1$ | 1 | $\dim E(1) = 1$ |