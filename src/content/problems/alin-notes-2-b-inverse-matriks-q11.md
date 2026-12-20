---
id: "alin-notes-2-b-inverse-matriks-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 11
question_label: "Post-test"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 49)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

Post-test

1. Bagaimana memeriksa apakah dua matriks saling inverse?
2. Bagaimana menentukan inverse matriks dengan menggunakan obe?
3. Apakah semua spl dapat diselesaikan dengan mencari inverse matriks koefisien?
4. Jika $Ax = b$ mempunyai solusi tunggal dan $A$ persegi, apakah $A$ pasti mempunyai inverse?
5. Diberikan $Ax = b$, $A$ persegi dan tidak memiliki inverse, bgm solusi SPL tersebut?
6. $Ax = 0$ mempunyai tak hingga banyak solusi, $A$ persegi, apa kesimpulanmu?
7. Pada kasus seperti apa metode menggunakan inverse tidak dapat digunakan untuk menyelsaikan SPL?
8. Pada prosedur apa saja yang menggunakan operasi baris elementer?

## Hint

Most questions reduce to the equivalence: $A$ is invertible if and only if $EBT(A) = I$.

## Solution

1. Two square matrices $A$ and $B$ of the same order are mutual inverses exactly when $AB = BA = I$. When both are square of the same order, checking $AB = I$ alone already forces $BA = I$.

2. Form the augmented matrix $(A|I)$ and apply elementary row operations until the left block is $I$. Then the right block is $A^{-1}$. If the left block develops a zero row, $A$ has no inverse.

3. No. The coefficient matrix must be square and invertible. A non-square matrix has no inverse, and a singular square matrix does not either. In those cases the solution, when it exists, must be found by elimination instead.

4. Yes. Suppose $A$ is singular. Then $Ax = 0$ has a nonzero solution $z$. If $x_0$ is the unique solution of $Ax = b$, then $x_0 + z \neq x_0$ also satisfies $A(x_0 + z) = Ax_0 + Az = b$, a contradiction. Hence $A$ must be invertible.

5. Since $A$ has no inverse, its row echelon form has a zero row, so the system is either inconsistent (no solution) or, if consistent, has infinitely many solutions. It never has exactly one solution. For $b = 0$ it is always consistent and has infinitely many solutions.

6. $A$ is singular: it has no inverse, its reduced row echelon form has a zero row (rank below $n$), its columns are linearly dependent, and $ad - bc = 0$ in the $2 \times 2$ case.

7. The inverse method fails whenever $A$ is not square, and whenever $A$ is square but singular (for a $2 \times 2$ matrix, when $ad - bc = 0$). In that case one must use elimination.

8. Elementary row operations are used in many procedures. They find $A^{-1}$ through $(A|I)$, solve linear systems with Gauss elimination or Gauss-Jordan, compute the row echelon form $EBT(A)$ and the rank, reduce a matrix to triangular form when computing its determinant, decide whether a matrix is invertible, and find bases of row, column, and null spaces.