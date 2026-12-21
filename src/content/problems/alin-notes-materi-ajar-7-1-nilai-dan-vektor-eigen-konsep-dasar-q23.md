---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 23
question_label: "Latihan 9"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 9: Menentukan ruang eigen

**1.** Apa hubungan ruang eigen $E_\lambda$ dengan ruang Null$(A - \lambda I)$

**2.** Apakah setiap elemen ruang eigen merupakan vektor eigen?

**3.** Buatlah prosedur untuk menentukan basis ruang eigen matriks $A$ yang bersesuaian dengan nilai eigen $\lambda$.

## Hint

An eigenspace is a null space, so its basis is a basis of the solution set of a homogeneous system.

## Solution

**1.** They are the same set:

$$E_\lambda = \operatorname{Null}(A - \lambda I).$$

Both consist of all vectors $\mathbf{x}$ with $(A - \lambda I)\mathbf{x} = 0$, that is, all solutions of $A\mathbf{x} = \lambda\mathbf{x}$.

**2. TIDAK.** The zero vector is always in $E_\lambda$, since $(A - \lambda I)0 = 0$, but $0$ is not an eigenvector. Every nonzero element of $E_\lambda$ is an eigenvector, so the set of eigenvectors is $E_\lambda \setminus \{0\}$.

**3.** To find a basis of $E_\lambda$:

1. Form the matrix $A - \lambda I$.
2. Solve the homogeneous system $(A - \lambda I)\mathbf{x} = 0$, for example by reducing $A - \lambda I$ to reduced row echelon form.
3. Identify the free variables and write the general solution as a linear combination of vectors, one per free variable.
4. Those vectors form a basis of $\operatorname{Null}(A - \lambda I) = E_\lambda$. The number of vectors is the nullity $n - \operatorname{rank}(A - \lambda I)$.

For example, for $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}$ and $\lambda = 3$, the matrix $A - 3I$ reduces to a form with one free variable, and a basis of $E_3$ is $\left\{ \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} \right\}$.
