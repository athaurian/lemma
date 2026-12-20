---
id: "alin-ik22-lk-05-q01"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (pp. 1-2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan vektor-vektor dalam $\mathbb{R}^3$

a. Berikan contoh fungsi yang bukan hasil kali dalam.

b. Berikan contoh hasil kali dalam berbobot. Bagaimana jika terdapat bobot nol atau negatif?

c. Berikan contoh hasil kali dalam di $\mathbb{R}^3$ yang dibangkitkan oleh sebuah matriks. Tuliskan matriks yang Anda pilih dan jelaskan kriteria matriks tersebut.

d. Apakah hasil kali titik merupakan hasil kali dalam berbobot atau hasil kali dalam yang dibangkitkan oleh matriks?

## Hint

An inner product must be positive definite, symmetric, and linear in each slot. Break one axiom on purpose to get a counterexample, and for the form $u^{T}Av$ ask what $A$ must satisfy.

## Solution

An inner product on $\mathbb{R}^3$ is a function $\langle u, v \rangle$ that is positive definite ($\langle u, u \rangle \ge 0$, with equality only when $u = 0$), symmetric ($\langle u, v \rangle = \langle v, u \rangle$), and linear in each slot.

a. The function
$$\langle u, v \rangle = u_1v_1 + u_2v_2 - u_3v_3$$
is symmetric and linear, but $\langle (0,0,1), (0,0,1) \rangle = -1 < 0$. It is not positive definite, so it is not an inner product.

Another example is $\langle u, v \rangle = (u_1v_1 + u_2v_2 + u_3v_3)^2$. It is not additive. With $u = w = (1,0,0)$ and $v = (1,0,0)$,
$$\langle u + w, v \rangle = 4 \quad \text{but} \quad \langle u, v \rangle + \langle w, v \rangle = 2.$$
It also fails positive definiteness, since $\langle (0,1,0), (0,1,0) \rangle = 0$ although $(0,1,0) \neq 0$.

b. For positive weights $w_1, w_2, w_3$,
$$\langle u, v \rangle_w = w_1u_1v_1 + w_2u_2v_2 + w_3u_3v_3$$
is an inner product. For example, take $(w_1, w_2, w_3) = (1, 2, 3)$. Then $\langle u, u \rangle_w = u_1^2 + 2u_2^2 + 3u_3^2 \ge 0$, and the sum is zero only when $u_1 = u_2 = u_3 = 0$. Symmetry and linearity follow from the sum term by term.

If one weight is zero, say $w_2 = 0$, then $\langle (0,1,0), (0,1,0) \rangle_w = 0$ although $(0,1,0) \neq 0$. The form is only positive semidefinite, not an inner product. If one weight is negative, say $w_3 = -1$, then $\langle (0,0,1), (0,0,1) \rangle_w = -1 < 0$, so positivity fails. In both cases the axioms break.

c. For a matrix $A$, define $\langle u, v \rangle_A = u^{T}Av$. This is an inner product exactly when $A$ is symmetric and positive definite. Take
$$A = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}.$$
The matrix is symmetric. Its leading principal minors are $2$, $2 \cdot 2 - 1 \cdot 1 = 3$, and $3 \cdot 3 = 9$, all positive, so $A$ is positive definite (its eigenvalues are $1$, $3$, and $3$). Symmetry of $A$ gives $\langle u, v \rangle_A = \langle v, u \rangle_A$, and positive definiteness gives $\langle u, u \rangle_A > 0$ for $u \neq 0$. Linearity comes from distributivity of matrix multiplication.

The criteria on $A$ are symmetry and positive definiteness, which is equivalent to $x^{T}Ax > 0$ for every $x \neq 0$, to all eigenvalues of $A$ being positive, or to all leading principal minors being positive.

d. The dot product is both. It is the weighted inner product with $w_1 = w_2 = w_3 = 1$, and it is the matrix-generated inner product with $A = I$, since $u^{T}Iv = u \cdot v$ and $I$ is symmetric and positive definite.