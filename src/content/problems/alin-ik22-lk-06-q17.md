---
id: "alin-ik22-lk-06-q17"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 17
language: "id"
question_label: "B5"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ matriks berordo 3x3. Terdapat basis $R^3$ yang terdiri atas vektor-vektor eigen dari $A$. Maka $A$ dapat didiagonalkan.

## Hint

Assemble the basis vectors as columns of a matrix and compute $AP$.

## Solution

**BENAR.** Let $\{v_1, v_2, v_3\}$ be a basis of $\mathbb{R}^3$ consisting of eigenvectors of $A$, with $Av_i = \lambda_i v_i$. Let $P = \begin{bmatrix} v_1 & v_2 & v_3 \end{bmatrix}$, which is invertible because its columns form a basis. Then

$$AP = A\begin{bmatrix} v_1 & v_2 & v_3 \end{bmatrix} = \begin{bmatrix} \lambda_1 v_1 & \lambda_2 v_2 & \lambda_3 v_3 \end{bmatrix} = P \begin{bmatrix} \lambda_1 & 0 & 0 \\ 0 & \lambda_2 & 0 \\ 0 & 0 & \lambda_3 \end{bmatrix} = PD.$$

Since $P$ is invertible, $P^{-1}AP = D$ with $D$ diagonal, so $A$ is diagonalizable.
