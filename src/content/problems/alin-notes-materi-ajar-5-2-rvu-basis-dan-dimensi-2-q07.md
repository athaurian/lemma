---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 7
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise (Latihan 4) from the RVU Basis dan Dimensi deck, with worked answers on p. 26. No rubric or answer key exists."
  - "The answer slide writes R_2 = {1, x, 2x^2, x^3+x^2+2x+1} and dim(P^n) = n+1, so P^n denotes polynomials of degree at most n."
  - "The answer slide lists S_2 = {(0,0,1), (1,1,0), (1,1,1)}, which is linearly dependent since (1,1,0) + (0,0,1) = (1,1,1). The solution replaces it with S_2 = {(0,0,1), (1,1,0), (0,1,1)}."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 4: Basis ruang vektor

Basis dari ruang vektor pada umumnya $V$ tidak tunggal.

- Berikan contoh tiga basis berbeda dari $R^2$.
- Berikan contoh lima basis berbeda dari $R^3$.
- Berikan basis $P^3$, $M^{2x3}$.
- Jumlah vektor dalam basis ruang vektor $V$ adalah sama dan disebut dimensi.
- Tentukan dimensi $P^n$, $M^{mxn}$, $R^n$.

## Hint

A set of $n$ vectors in an $n$-dimensional space is a basis exactly when it is linearly independent. For $M^{2x3}$ use the elementary matrices with a single $1$. For the dimensions, count the vectors in a basis you already know.

## Solution

**Three bases of $R^2$:**
$$T_1 = \{(0, 1), (1, 0)\}, \quad T_2 = \{(2, 0), (1, 1)\}, \quad T_3 = \{(5, 1), (8, 0)\}.$$
Each is a pair of non-parallel vectors, hence independent, and two independent vectors in $R^2$ span $R^2$.

**Five bases of $R^3$:**
$$\begin{aligned} S_1 &= \{(0, 1, 0), (1, 0, 0), (0, 0, 1)\}, \\ S_2 &= \{(0, 0, 1), (1, 1, 0), (0, 1, 1)\}, \\ S_3 &= \{(0, 5, 0), (5, 0, 0), (0, 0, 5)\}, \\ S_4 &= \{(0, 1, 0), (1, 0, 0), (1, 1, 1)\}, \\ S_5 &= \{(1, 1, 0), (1, 0, 1), (0, 1, 1)\}. \end{aligned}$$
Each set has three vectors and nonzero determinant, so each is independent and therefore a basis of $R^3$. The answer slide lists $S_2 = \{(0, 0, 1), (1, 1, 0), (1, 1, 1)\}$, but that set is dependent since $(1, 1, 0) + (0, 0, 1) = (1, 1, 1)$, so it is replaced here by an independent choice.

**Bases of $P^3$ and $M^{2x3}$:**
$$R_1 = \{1, x, x^2, x^3\}, \qquad R_2 = \{1, x, 2x^2, x^3 + x^2 + 2x + 1\}.$$
Both have four independent vectors, so both are bases of $P^3$ (polynomials of degree at most 3).

For $M^{2x3}$, a basis is the six elementary matrices
$$\left\{ \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} \right\}.$$

**Dimensions:** every basis of a finite-dimensional space has the same number of vectors, and that number is the dimension:
- $\dim(R^n) = n$ (the standard basis has $n$ vectors).
- $\dim(P^n) = n + 1$ (a basis is $1, x, \dots, x^n$).
- $\dim(M^{mxn}) = m \times n$ (one elementary matrix for each of the $m \times n$ entries).
