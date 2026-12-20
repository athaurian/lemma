---
id: "alin-ik22-lk-06-q07"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 7
language: "id"
question_label: "7"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-06-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan masing-masing satu contoh matriks berordo 3x3 yang (a) mempunyai tiga nilai eigen berbeda, (b) dua nilai eigen berbeda dan (c) satu nilai eigen. (d) Mungkinkah ada matriks 3x3 yang mempunyai empat nilai eigen berbeda? Jelaskan.

## Hint

Diagonal matrices make the eigenvalue count easy to control. For (d) count the degree of the characteristic polynomial.

## Solution

(a) Three distinct eigenvalues:

$$A_1 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$$

has eigenvalues $1, 2, 3$.

(b) Two distinct eigenvalues:

$$A_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$$

has eigenvalues $1$ (twice) and $2$.

(c) One eigenvalue:

$$A_3 = I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

has the single eigenvalue $1$ with algebraic multiplicity $3$.

(d) No. The characteristic polynomial of a $3 \times 3$ matrix has degree $3$, so it has at most three distinct roots over $\mathbb{R}$ (or $\mathbb{C}$), counted with multiplicity. Every distinct eigenvalue is a root, so a $3 \times 3$ matrix has at most three distinct eigenvalues. Four distinct eigenvalues would need a characteristic polynomial of degree at least $4$.
