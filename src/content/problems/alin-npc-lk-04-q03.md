---
id: "alin-npc-lk-04-q03"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 3
question_label: "B3"
points: 15
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-04-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks

$$A = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}.$$

a. (3 poin) Tentukan semua nilai eigen dari $A$.

b. (3 poin) Ambil $\lambda$, salah satu nilai eigen dari $A$. Tentukan himpunan semua vektor eigen yang bersesuaian dengannya?

c. (3 poin) Tentukan Ruang Eigen dari $A$ yang bersesuaian dengan $\lambda$! (nilai eigen yang dipilih bagian (b))

d. (3 poin) Apakah Ruang Eigen memuat selain vektor eigen?

e. (3 poin) Tentukan Ruang Eigen untuk nilai eigen selain $\lambda$!

## Hint

Solve $\det(A - \lambda I) = 0$ first. For each eigenvalue, the eigenvectors are the nonzero solutions of $(A - \lambda I)\mathbf{x} = \mathbf{0}$.

## Solution

a. The characteristic polynomial is

$$\det(A - \lambda I) = (6 - \lambda)(3 - \lambda) - 4 = \lambda^{2} - 9\lambda + 14 = (\lambda - 7)(\lambda - 2).$$

So the eigenvalues are $\lambda_1 = 7$ and $\lambda_2 = 2$.

b. Take $\lambda = 7$. Then

$$A - 7I = \begin{bmatrix} -1 & -2 \\ -2 & -4 \end{bmatrix},$$

whose rows both give $x + 2y = 0$, so $x = -2y$. Writing $y = -t$ gives $(x,y) = (2t, -t)$. The set of all eigenvectors for $\lambda = 7$ is therefore

$$\{t(2,-1)^{T} : t \in \mathbb{R},\ t \neq 0\}.$$

c. The eigenspace is the same set with $t = 0$ included:

$$E_{7} = Null(A - 7I) = \operatorname{span}\{(2,-1)^{T}\} = \{t(2,-1)^{T} : t \in \mathbb{R}\}.$$

d. Yes. $E_{7}$ contains the zero vector, and $\mathbf{0}$ is not an eigenvector. The eigenspace is exactly the set of all eigenvectors together with $\mathbf{0}$.

e. For $\lambda = 2$,

$$A - 2I = \begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix},$$

which gives $2x - y = 0$, so $y = 2x$. Hence

$$E_{2} = Null(A - 2I) = \operatorname{span}\{(1,2)^{T}\} = \{s(1,2)^{T} : s \in \mathbb{R}\}.$$
