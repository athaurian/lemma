---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 13
question_label: "Latihan 8"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 37-38)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 8

Tentukan apakah pernyataan di bawah ini bernilai benar atau salah!

1. Jika $A\mathbf{x} - a\mathbf{x} = 0$ untuk skalar tak nol $a$, maka $\mathbf{x}$ adalah vektor eigen.
2. Jika $a$ bukan nilai eigen $A$, maka spl $(aI - A)\mathbf{x} = 0$ mempunyai tepat satu penyelesaian.
3. Setiap matriks identitas mempunyai satu nilai eigen $1$.
4. Matriks dengan nilai eigen $1$ saja adalah matriks identitas.
5. Jika berikut ini adalah suku banyak karakteristik matriks $A$
   $p(\lambda) = (\lambda - 1)^2(\lambda - 2)^3(\lambda - 3)$ maka $A$ berukuran $5\times5$.
6. Jika berikut ini adalah suku banyak karakteristik matriks $A$
   $p(\lambda) = (\lambda - 1)^2(\lambda - 2)^3(\lambda - 3)$, maka $A^2$ tidak mempunyai inverse.

## Hint

For each statement, check the definition and look for a small counterexample. The degree of the characteristic polynomial equals the size of the matrix.

## Solution

**1. SALAH.** The equation $A\mathbf{x} = a\mathbf{x}$ with $a \neq 0$ shows that $\mathbf{x}$ is an eigenvector only if $\mathbf{x} \neq 0$. For $\mathbf{x} = 0$ the equation holds for every $a$, and the zero vector is not an eigenvector.

**2. BENAR.** If $a$ is not an eigenvalue, then $\det(aI - A) \neq 0$, so the homogeneous system $(aI - A)\mathbf{x} = 0$ has only the trivial solution, that is, exactly one solution.

**3. BENAR.** For $I_n$, $\det(I_n - \lambda I) = (1 - \lambda)^n$, so $1$ is its only eigenvalue.

**4. SALAH.** $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has the single eigenvalue $1$, but it is not the identity matrix.

**5. SALAH.** The polynomial has degree $2 + 3 + 1 = 6$, so $A$ is $6 \times 6$.

**6. SALAH.** The eigenvalues $1$, $2$, $3$ of $A$ are all nonzero, so $\det(A) \neq 0$ and $A$ is invertible. Then $A^2$ is invertible as well (its eigenvalues are $1$, $4$, $9$).

The printed answer key gives: 1. SALAH, 2. BENAR, 3. BENAR, 4. SALAH, 5. SALAH, 6. SALAH.
