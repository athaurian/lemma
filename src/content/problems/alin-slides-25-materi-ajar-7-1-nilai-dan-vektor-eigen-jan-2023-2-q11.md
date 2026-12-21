---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 11
question_label: "Latihan 8"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (pp. 31-32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer key on page 32 gives only BENAR/SALAH, so the solution supplies the justification for items 2 to 6."
---

## Problem

Latihan 8

Tentukan apakah pernyataan di bawah ini bernilai benar atau salah!

1. Jika $Ax - ax = 0$ untuk skalar tak nol $a$, maka $x$ adalah vektor eigen.
2. Jika $a$ bukan nilai eigen $A$, maka spl $(aI - A)x = 0$ mempunyai tepat satu penyelesaian.
3. Setiap matriks identitas mempunyai satu nilai eigen 1.
4. Matriks dengan nilai eigen 1 saja adalah matriks identitas.
5. Jika berikut ini adalah suku banyak karakteristik matriks $A$: $p(\lambda) = (\lambda - 1)^2(\lambda - 2)^3(\lambda - 3)$, maka $A$ berukuran $5\times5$.
6. Jika berikut ini adalah suku banyak karakteristik matriks $A$: $p(\lambda) = (\lambda - 1)^2(\lambda - 2)^3(\lambda - 3)$, maka $A^2$ tidak mempunyai inverse.

## Hint

Check each statement against the definition of an eigenvalue, and test the doubtful ones with a small counterexample.

## Solution

1. SALAH. $Ax - ax = 0$ with $a \ne 0$ means $Ax = ax$. This makes $x$ an eigenvector only if $x \ne 0$. For $x = 0$ the equation is true for every $a$, and the zero vector is not an eigenvector. The slide's key: "SALAH, jika x vektor nol maka x bukan vektor eigen".

2. BENAR. If $a$ is not an eigenvalue, then $\det(A - aI) \ne 0$. Since $\det(aI - A) = (-1)^n\det(A - aI) \ne 0$, the matrix $aI - A$ is invertible, and $(aI - A)x = 0$ has only the trivial solution, exactly one solution.

3. BENAR. For $I_n$, $I_n - \lambda I = (1 - \lambda)I_n$, so $\det(I_n - \lambda I) = (1 - \lambda)^n$. The only eigenvalue is $1$, with multiplicity $n$.

4. SALAH. Counterexample: $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ is upper triangular, so its only eigenvalue is $1$, but $A \ne I_2$.

5. SALAH. The degree is $2 + 3 + 1 = 6$, so $A$ is $6\times6$, not $5\times5$.

6. SALAH. The eigenvalues of $A$ are $1$, $2$, and $3$, all nonzero, so $\det(A) = 1^2 \cdot 2^3 \cdot 3 = 24 \ne 0$ and $A$ is invertible. Then $A^2$ is invertible as well, with $\det(A^2) = 24^2 \ne 0$. Equivalently, the eigenvalues of $A^2$ are $1$, $4$, and $9$, none of them zero.
