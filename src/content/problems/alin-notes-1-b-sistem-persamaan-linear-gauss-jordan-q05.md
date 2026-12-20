---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 5
question_label: "Bentuk EB"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan bentuk-bentuk eselon baris dari matriks $A$:

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 1 & 1 & 0 \end{bmatrix}$$

Tentukan EBT(A).

Ada berapa bentuk eselon baris dari A?

Ada berapa bentuk eselon baris tereduksi dari A?

## Hint

Reduce A until the pivots are the only nonzero entries of their columns. The fully reduced result is unique, but the intermediate echelon forms are not.

## Solution

$\det(A) = 1(0 - 1) - 2(0 - 1) + 3(0 - 2) = -5 \ne 0$, so A is invertible and its unique reduced row echelon form is the identity:

$$\text{EBT}(A) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

One reduction:

$$R_3 \leftarrow R_3 - R_1: \ \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & -1 & -3 \end{bmatrix}$$

$$R_3 \leftarrow R_3 + \tfrac{1}{2}R_2: \ \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -\tfrac{5}{2} \end{bmatrix}$$

$$R_3 \leftarrow -\tfrac{2}{5}R_3: \ \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$

$$R_2 \leftarrow \tfrac{1}{2}(R_2 - R_3): \ \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

$$R_1 \leftarrow R_1 - 3R_3: \ \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

$$R_1 \leftarrow R_1 - 2R_2: \ \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

Banyaknya bentuk eselon baris: infinitely many. Because A is invertible, every matrix of the pattern

$$\begin{bmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{bmatrix}$$

with arbitrary values of $a, b, c$ is row equivalent to A (all such matrices have rank 3, hence the same row space) and satisfies the echelon conditions. So there is one structural pattern but infinitely many actual echelon forms.

Banyaknya bentuk eselon baris tereduksi: exactly one, the identity matrix above, because the reduced row echelon form of a matrix is unique.