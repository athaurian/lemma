---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 4
question_label: "Latihan: Sifat-sifat matriks invers"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: Sifat-sifat matriks invers

Asumsi: $A$ mempunyai inverse

1. Inverse dari $A$, yaitu $A^{-1}$ adalah tunggal. Buktikan
2. $(A^{-1})^{-1} = $ ......
3. $(A^n)^{-1} = $ ........ ($n$ bilangan bulat positif).
4. Jika $k$ skalar tidak nol, maka $(kA)^{-1} = $ ........
5. $B_{n \times n}$ mempunyai inverse maka $AB$ mempunyai inverse dan $(AB)^{-1} = $ ....

## Hint

Everything follows from the defining equations $AA^{-1} = A^{-1}A = I$. For uniqueness, start from two candidates $B$ and $C$ and insert the identity between them.

## Solution

**1. Uniqueness.** Suppose $B$ and $C$ are both inverses of $A$, so $AB = BA = I$ and $AC = CA = I$. Then

$$B = BI = B(AC) = (BA)C = IC = C,$$

so the inverse is unique.

**2.** $(A^{-1})^{-1} = A$. Since $A^{-1}A = AA^{-1} = I$, the matrix $A$ satisfies the definition of the inverse of $A^{-1}$, and by uniqueness it is the only one.

**3.** $(A^n)^{-1} = (A^{-1})^n$ for every positive integer $n$. Indeed, grouping the factors,

$$A^n (A^{-1})^n = \underbrace{(AA \cdots A)}_{n}\underbrace{(A^{-1} \cdots A^{-1})}_{n} = I,$$

and $(A^{-1})^n A^n = I$ by the same cancellation, so the claim follows from uniqueness.

**4.** $(kA)^{-1} = \frac{1}{k}A^{-1}$ for $k \neq 0$. Check:

$$(kA)\left(\frac{1}{k}A^{-1}\right) = k \cdot \frac{1}{k} \cdot AA^{-1} = I, \qquad \left(\frac{1}{k}A^{-1}\right)(kA) = \frac{1}{k} \cdot k \cdot A^{-1}A = I.$$

**5.** $(AB)^{-1} = B^{-1}A^{-1}$. Check both orders:

$$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I, \qquad (B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}B = I.$$

The inverse of a product is the product of the inverses in the reverse order. This extends to any finite product: if every factor is invertible, the product is invertible, while a singular factor makes the product singular.
