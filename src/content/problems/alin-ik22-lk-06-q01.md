---
id: "alin-ik22-lk-06-q01"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 1
language: "id"
question_label: "1"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-06-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The PDF prints \"Lembar Kerja 7\" although the archive file name says LK6. The printed title is kept in assessment_title."
---

## Problem

Berikan contoh matriks $A$ dengan ordo 2x2 beserta dua vektor $a$ dan $b$, dengan ketentuan $a$ merupakan vektor eigen dari $A$ dan $b$ bukan merupakan vektor eigen dari $A$. Tentukan juga nilai eigen yang bersesuaian dengan $a$.

## Hint

A diagonal $2 \times 2$ matrix is the easiest choice: its standard basis vectors are eigenvectors, and a vector whose image is not a multiple of itself is not an eigenvector.

## Solution

Take

$$A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}, \qquad a = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad b = \begin{bmatrix} 1 \\ 1 \end{bmatrix}.$$

Then

$$A a = \begin{bmatrix} 2 \\ 0 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix} = 2a,$$

so $a$ is an eigenvector of $A$, and the corresponding eigenvalue is $\lambda = 2$.

On the other hand,

$$A b = \begin{bmatrix} 2 \\ 3 \end{bmatrix}.$$

If $b$ were an eigenvector, some scalar $\mu$ would satisfy $A b = \mu b$, that is $(2, 3) = \mu(1, 1)$. The first component forces $\mu = 2$ and the second forces $\mu = 3$, a contradiction. Hence $b$ is not an eigenvector of $A$.
