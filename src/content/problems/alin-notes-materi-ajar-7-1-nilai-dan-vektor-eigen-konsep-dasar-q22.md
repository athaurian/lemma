---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 22
question_label: "Contoh: Menentukan ruang eigen Eλ"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 50)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: Menentukan ruang eigen $E_\lambda$

Diberikan matriks $A$ dan salah satu nilai eigennya, yaitu $\lambda = 3$. Akan ditentukan semua vektor eigen yang bersesuaian dengan $\lambda = 3$.

$$A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}$$

## Hint

Solve the homogeneous system $(A - \lambda I)\mathbf{x} = 0$ for $\lambda = 3$. Its solution set is the eigenspace.

## Solution

Form $A - 3I$:

$$A - 3I = \begin{pmatrix} 1 - 3 & 1 & 1 \\ 0 & 3 - 3 & 3 \\ -2 & 1 & 1 - 3 \end{pmatrix} = \begin{pmatrix} -2 & 1 & 1 \\ 0 & 0 & 3 \\ -2 & 1 & -2 \end{pmatrix}.$$

Solve $(A - 3I)\mathbf{x} = 0$:

$$\begin{pmatrix} -2 & 1 & 1 \\ 0 & 0 & 3 \\ -2 & 1 & -2 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix},$$

that is,

$$-2x_1 + x_2 + x_3 = 0, \qquad 3x_3 = 0, \qquad -2x_1 + x_2 - 2x_3 = 0.$$

The second equation gives $x_3 = 0$. Substituting into the first (or the third) gives $-2x_1 + x_2 = 0$, so $x_2 = 2x_1$.

The general solution is

$$x_1 = a, \qquad x_2 = 2a, \qquad x_3 = 0, \qquad a \in \mathbb{R},$$

so the set of solutions is

$$E_3 = \operatorname{Null}(A - 3I) = \left\{ a\begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} : a \in \mathbb{R} \right\}.$$

The set of eigenvectors corresponding to $\lambda = 3$ is $E_3$ without the zero vector:

$$\left\{ a\begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} : a \neq 0, a \in \mathbb{R} \right\}.$$

A basis of $E_3$ is $\left\{ \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} \right\}$. The handwritten solution on the photographed slide writes the same space as $t\begin{pmatrix} 1/2 \\ 1 \\ 0 \end{pmatrix}$ with $t \in \mathbb{R}$.
