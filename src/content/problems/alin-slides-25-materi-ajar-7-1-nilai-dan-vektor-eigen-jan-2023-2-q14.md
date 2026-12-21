---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 14
question_label: "Latihan 9"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 41)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 9: Menentukan ruang eigen

**1.** Apa hubungan ruang eigen $E_\lambda$ dengan ruang Null$(A - \lambda I)$

**2.** Apakah setiap elemen ruang eigen merupakan vektor eigen?

**3.** Buatlah prosedur untuk menentukan basis ruang eigen matriks $A$ yang bersesuaian dengan nilai eigen $\lambda$.

## Hint

Write the defining condition of $E_\lambda$ as a homogeneous system, and think about which of its solutions are eigenvectors.

## Solution

1. $E_\lambda = \operatorname{Null}(A - \lambda I)$. Indeed, $x \in E_\lambda$ means $Ax = \lambda x$, which is equivalent to $(A - \lambda I)x = 0$.

2. TIDAK. The zero vector belongs to $E_\lambda$ but is not an eigenvector, since eigenvectors must be nonzero. Every nonzero element of $E_\lambda$ is an eigenvector.

3. Procedure:
   - Form the matrix $A - \lambda I$.
   - Solve the homogeneous system $(A - \lambda I)x = 0$, for example by row reducing $A - \lambda I$ to echelon form.
   - Write the general solution as a linear combination of free-variable parameters.
   - The vectors attached to the free variables form a basis of $\operatorname{Null}(A - \lambda I) = E_\lambda$.

   The number of basis vectors equals the nullity of $A - \lambda I$, which is the geometric multiplicity of $\lambda$.
