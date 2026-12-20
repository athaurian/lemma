---
id: "alin-npc-lk-07-q13"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 2
question_label: "2"
points: 15
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 1-2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 2)"
has_diagram: false
---

## Problem

2. Apakah nilai eigen dari suatu matriks selalu merupakan bilangan riil? Jelaskan alasanmu disertai dengan contohnya.

## Hint

Eigenvalues are roots of the characteristic polynomial. Recall that a polynomial with real coefficients can have non-real complex roots.

## Solution

No, eigenvalues are not always real numbers.

Eigenvalues of $A$ are the roots of the characteristic polynomial $\det(\lambda I - A) = 0$. A polynomial with real coefficients can have complex roots, and then $A$ has complex eigenvalues.

Example: for
$$A = \begin{bmatrix} 0 & -4 \\ 1 & 1 \end{bmatrix},$$
the characteristic polynomial is
$$\det(\lambda I - A) = \det\begin{bmatrix} \lambda & 4 \\ -1 & \lambda - 1 \end{bmatrix} = \lambda(\lambda - 1) + 4 = \lambda^{2} - \lambda + 4.$$
Its discriminant is $1 - 16 = -15 < 0$, so $\lambda^{2} - \lambda + 4 = 0$ has no real roots. The eigenvalues are
$$\lambda = \frac{1 \pm i\sqrt{15}}{2},$$
which are complex numbers. Hence $A$ has no real eigenvalue.

More generally, a real $n \times n$ matrix always has $n$ eigenvalues in $\mathbb{C}$ counted with algebraic multiplicity, and non-real eigenvalues occur in conjugate pairs.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 1-2), bobot 15:

Nilai eigen dari suatu matriks tidak selalu merupakan bilangan riil. Apabila polinom karakteristik dari $A$ memiliki akar bilangan kompleks maka $A$ akan memiliki nilai eigen bilangan kompleks. Contohnya adalah matriks $A = \begin{bmatrix} 0 & -4 \\ 1 & 1 \end{bmatrix}$. Matriks $A$ tersebut memiliki polinom karakteristik $\det(\lambda I - A) = \lambda^{2} - \lambda + 4 = 0$. Diskriminan dari polinom karakteristik $A$ bernilai negatif sehingga polinom tersebut tidak memiliki akar riil dan akibatnya $A$ tidak memiliki nilai eigen riil.