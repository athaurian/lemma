---
id: "alin-notes-2-b-inverse-matriks-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 15)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Sifat-sifat matriks invers (buktikan sbg latihan)

Jika $A_{n \times n}$ memiliki inverse, maka:

1. Inverse dari $A$, yaitu $A^{-1}$ adalah tunggal
2. $(A^{-1})^{-1} = A$
3. Jika $A$ memiliki inverse, maka $A^{n}$ juga mempunyai inverse dan $(A^{n})^{-1} = (A^{-1})^{n}$ ($n$ adalah bilangan bulat positif).
4. Jika $k$ skalar tidak nol, maka $(kA)^{-1} = \frac{1}{k} A^{-1}$
5. $B_{n \times n}$ mempunyai inverse maka $AB$ mempunyai inverse dan $(AB)^{-1} = B^{-1}A^{-1}$

## Hint

Every proof follows the same pattern: show that the proposed matrix multiplies the original one to the identity on both sides, then use the uniqueness of the inverse.

## Solution

Throughout, $A$, $B$ are $n \times n$ matrices and $I$ is the $n \times n$ identity.

**1. Uniqueness.** Suppose $B$ and $C$ are both inverses of $A$, so $AB = BA = I$ and $AC = CA = I$. Then

$$B = BI = B(AC) = (BA)C = IC = C.$$

So the inverse is unique.

**2. $(A^{-1})^{-1} = A$.** Since $A^{-1}A = AA^{-1} = I$, the matrix $A$ is an inverse of $A^{-1}$. By uniqueness of the inverse, $A = (A^{-1})^{-1}$.

**3. $(A^{n})^{-1} = (A^{-1})^{n}$ for positive integers $n$.** Prove it by induction on $n$. For $n = 1$ the claim is $A^{-1} = A^{-1}$. Assume $(A^{n})^{-1} = (A^{-1})^{n}$. Then

$$A^{n+1}(A^{-1})^{n+1} = A^{n}(A A^{-1})(A^{-1})^{n} = A^{n}(A^{-1})^{n} = I,$$

and

$$(A^{-1})^{n+1}A^{n+1} = (A^{-1})^{n}(A^{-1} A)A^{n} = (A^{-1})^{n}A^{n} = I.$$

So $(A^{-1})^{n+1}$ is the inverse of $A^{n+1}$, as required.

**4. $(kA)^{-1} = \frac{1}{k}A^{-1}$ for $k \neq 0$.** Compute

$$(kA)\left(\frac{1}{k}A^{-1}\right) = k \cdot \frac{1}{k} \cdot AA^{-1} = I, \qquad \left(\frac{1}{k}A^{-1}\right)(kA) = \frac{1}{k} \cdot k \cdot A^{-1}A = I.$$

Hence $\frac{1}{k}A^{-1}$ is the inverse of $kA$.

**5. $(AB)^{-1} = B^{-1}A^{-1}$.** Compute

$$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I,$$

and

$$(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I.$$

Therefore $B^{-1}A^{-1}$ is the inverse of $AB$.