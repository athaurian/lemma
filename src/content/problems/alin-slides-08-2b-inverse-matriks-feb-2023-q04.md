---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 4
question_label: "Sifat-sifat matriks invers"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Sifat-sifat matriks invers (buktikan sbg latihan).

Jika $A_{n \times n}$ memiliki inverse, maka:

1. Inverse dari $A$, yaitu $A^{-1}$ adalah tunggal.
2. $(A^{-1})^{-1} = A$.
3. Jika $A$ memiliki inverse, maka $A^n$ juga mempunyai inverse dan $(A^n)^{-1} = (A^{-1})^n$ ($n$ adalah bilangan bulat positif).
4. Jika $k$ skalar tidak nol, maka $(kA)^{-1} = \frac{1}{k}A^{-1}$.
5. $B_{n \times n}$ mempunyai inverse maka $AB$ mempunyai inverse dan $(AB)^{-1} = B^{-1}A^{-1}$.

## Hint

Every part follows from the defining equations $AB = BA = I$: propose the claimed inverse, multiply it with the matrix, and use associativity together with part 1 (uniqueness) to conclude equality.

## Solution

Throughout, $M^{-1}$ denotes the unique matrix with $MM^{-1} = M^{-1}M = I$.

**(1)** Suppose $B$ and $C$ both satisfy $AB = BA = I$ and $AC = CA = I$. Then
$$B = BI = B(AC) = (BA)C = IC = C,$$
so the inverse is unique.

**(2)** Since $A^{-1}A = AA^{-1} = I$, the matrix $A$ is an inverse of $A^{-1}$. By part 1 the inverse of $A^{-1}$ is unique, hence $(A^{-1})^{-1} = A$.

**(3)** By induction on $n$. For $n = 1$ this is part 2. If $(A^n)^{-1} = (A^{-1})^n$, then
$$A^{n+1}(A^{-1})^{n+1} = A^n A A^{-1} (A^{-1})^n = A^n (A^{-1})^n = I,$$
and similarly $(A^{-1})^{n+1}A^{n+1} = I$. Hence $A^{n+1}$ is invertible with inverse $(A^{-1})^{n+1}$.

**(4)** For $k \neq 0$,
$$(kA)\left(\frac{1}{k}A^{-1}\right) = k \cdot \frac{1}{k} AA^{-1} = I, \qquad \left(\frac{1}{k}A^{-1}\right)(kA) = \frac{1}{k} \cdot k A^{-1}A = I,$$
so $(kA)^{-1} = \frac{1}{k}A^{-1}$.

**(5)** Compute
$$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I,$$
and
$$(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}B = I.$$
Hence $AB$ is invertible and its inverse is $B^{-1}A^{-1}$.
