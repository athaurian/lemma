---
id: "alin-npc-lk-07-q14"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 3
question_label: "3"
points: 18
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 2-3)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 2-3)"
has_diagram: false
audit_notes:
  - "Sub-parts c and d of the source print the same eigenspace {t(1/2, 1) : t in R}. Both are transcribed as printed."
---

## Problem

3. Diberikan matriks $A = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$. Untuk masing-masing bagian:

a. Tentukan semua nilai eigen dari A.

b. Ambil $\lambda$, salah satu nilai eigen dari A. Tentukan himpunan semua vektor eigen yang bersesuaian dengannya?

c. Ruang eigen dari $A$ yang bersesuaian dengan $\lambda$ (nilai eigen yang dipilih di bagian (b)) adalah

d. Pada contoh di atas, ruang eigennya adalah

e. Apakah ruang eigen memuat selain vektor eigen?

f. Tentukan ruang eigen untuk nilai eigen lain selain $\lambda$.

## Hint

Solve $\det(\lambda I - A) = 0$ for the eigenvalues, then for each eigenvalue solve $(\lambda I - A)x = 0$ to get the eigenspaces.

## Solution

a. $\lambda I - A = \begin{bmatrix} \lambda - 6 & 2 \\ 2 & \lambda - 3 \end{bmatrix}$, so
$$\det(\lambda I - A) = (\lambda-6)(\lambda-3) - 4 = \lambda^{2} - 9\lambda + 14 = (\lambda - 7)(\lambda - 2).$$
Hence the eigenvalues are $\lambda = 7$ or $\lambda = 2$.

b. Take $\lambda = 2$. Then $(\lambda I - A)\mathbf{x} = \mathbf{0}$ is
$$\begin{bmatrix} -4 & 2 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$
so $-4x_{1} + 2x_{2} = 0$, that is $x_{2} = 2x_{1}$. The solutions are
$$\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix} = \begin{bmatrix} t/2 \\ t \end{bmatrix} = t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix},$$
and the set of all eigenvectors corresponding to $\lambda = 2$ is $\left\{ t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \setminus \{\mathbf{0}\} \right\}$.

c. The eigenspace of $A$ corresponding to $\lambda = 2$ (the eigenvalue chosen in (b)) is $\left\{ t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\}$.

d. In the example above the eigenspace is $\left\{ t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\}$.

e. Yes. The zero vector $\mathbf{0}$ is not an eigenvector of $A$, but it belongs to the eigenspace. An eigenvector must be nonzero.

f. Take $\lambda = 7$. Then $(\lambda I - A)\mathbf{x} = \mathbf{0}$ is
$$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$
so $x_{1} + 2x_{2} = 0$, and the eigenspace corresponding to $\lambda = 7$ is $\left\{ t\begin{bmatrix} -2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\}$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 2-3), bobot: masing-masing bagian 3, total 18.

- a. $\lambda I - A = \begin{bmatrix} \lambda - 6 & 2 \\ 2 & \lambda - 3 \end{bmatrix}$, $\det(\lambda I - A) = \lambda^{2} - 9\lambda + 14 = (\lambda-7)(\lambda-2)$, so $\lambda = 7$ atau $\lambda = 2$.
- b. With $\lambda = 2$: $\begin{bmatrix} -4 & 2 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$ has solution $\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix} = \begin{bmatrix} t/2 \\ t \end{bmatrix} = t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix}$. The set of all eigenvectors is $\left\{ t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \setminus \{\mathbf{0}\} \right\}$.
- c. $\left\{ t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\}$.
- d. $\left\{ t\begin{bmatrix} 1/2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\}$.
- e. Ya, vektor $\mathbf{0}$ bukan vektor eigen dari $A$ tetapi terkandung di dalam ruang eigen.
- f. With $\lambda = 7$: $\left\{ t\begin{bmatrix} -2 \\ 1 \end{bmatrix} : t \in \mathbb{R} \right\}$.