---
id: "alin-npc-lk-07-q16"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 5
question_label: "5"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 4)"
has_diagram: false
audit_notes:
  - "Item 5) is printed as: det(lambda I - A) is a degree-n polynomial with a root 0 when rref(A) != I. As printed it concerns lambda = 0 only, so it is equivalent to items 1)-4) only in the case lambda = 0. The answer discusses this reading."
  - "The answer key prints the statement of item 5 without a solution."
---

## Problem

5. Jika A matriks nxn, $\lambda$ adalah bilangan nyata, dan k adalah bilangan bulat positif, maka pernyataan-pernyataan berikut ekuivalen (mempunyai nilai kebenaran yang sama):

1) $\lambda$ adalah nilai eigen untuk A

2) $\lambda$ adalah akar persamaan karakteristik $\det(\lambda I - A) = 0$

3) Terdapat vektor tak nol x sedemikian hingga $A\mathbf{x} = \lambda\mathbf{x}$

4) SPL $(\lambda I - A)\mathbf{x} = 0$ mempunyai penyelesaian non trivial

5) $\det(\lambda I - A)$ adalah polinom berderajat $n$ yang salah satu akarnya bernilai 0 bila bentuk ebt$(A) \neq I$

## Hint

Use the definition of eigenvalue and the fact that a square homogeneous system has a nontrivial solution exactly when its coefficient matrix is singular.

## Solution

Let $A$ be $n \times n$ and $\lambda \in \mathbb{R}$.

- 1) $\Leftrightarrow$ 3): by definition, $\lambda$ is an eigenvalue of $A$ when there is a nonzero vector $\mathbf{x}$ with $A\mathbf{x} = \lambda\mathbf{x}$.
- 3) $\Leftrightarrow$ 4): $A\mathbf{x} = \lambda\mathbf{x} \Leftrightarrow (\lambda I - A)\mathbf{x} = \mathbf{0}$, and $\mathbf{x} \neq \mathbf{0}$ is exactly a nontrivial solution of the homogeneous system.
- 4) $\Leftrightarrow$ 2): the homogeneous system $(\lambda I - A)\mathbf{x} = \mathbf{0}$ has a nontrivial solution if and only if $\lambda I - A$ is singular, that is, $\det(\lambda I - A) = 0$, which says exactly that $\lambda$ is a root of the characteristic equation.

So 1), 2), 3) and 4) are equivalent.

About 5): as printed, it concerns the root $0$. Indeed $\det(\lambda I - A)$ is a degree-$n$ polynomial in $\lambda$, and its constant term is $\det(-A) = (-1)^{n}\det(A)$. Moreover $rref(A) \neq I$ exactly when $A$ is not invertible, i.e. $\det(A) = 0$. Hence $0$ is a root of $\det(\lambda I - A)$ if and only if $rref(A) \neq I$. This is precisely the case $\lambda = 0$ of the equivalence 1)-4): $0$ is an eigenvalue of $A$ if and only if $A\mathbf{x} = \mathbf{0}$ has a nontrivial solution. As a statement about an arbitrary $\lambda$, item 5) is not equivalent to the others. It holds for $\lambda = 0$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 4), bobot: masing-masing bagian 1, total 5.

The answer key only reprints the list of equivalent statements (no worked solution):

1) $\lambda$ adalah nilai eigen untuk A

2) $\lambda$ adalah akar persamaan karakteristik $\det(\lambda I - A) = 0$

3) Terdapat vektor tak nol x sedemikian hingga $A\mathbf{x} = \lambda\mathbf{x}$

4) SPL $(\lambda I - A)\mathbf{x} = 0$ mempunyai penyelesaian non trivial

5) $\det(\lambda I - A)$ adalah polinom berderajat $n$ yang salah satu akarnya bernilai 0 bila bentuk ebt$(A) \neq I$