---
id: "alin-ik22-lk-05-q02"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-05-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $p = a_0 + a_1x + a_2x^2$, $q = b_0 + b_1x + b_2x^2$ dan $r = c_0 + c_1x + c_2x^2$ adalah sembarang vektor-vektor di $P^2$.

a. Berikan contoh hasil kali dalam berbobot di $P^2$ dan tunjukkan fungsi tersebut memenuhi 4 aksioma hasil kali dalam.

b. Hitung panjang vektor $x^2$.

c. Apakah $x^2$ ortogonal dengan $2 + x$?

## Hint

A weighted inner product on $P^2$ can weigh the three coefficients. Check the axioms on the coefficients, then read off the coefficients of $x^2$ and of $2 + x$.

## Solution

Take the weighted inner product on coefficient vectors
$$\langle p, q \rangle = a_0b_0 + 2a_1b_1 + 3a_2b_2.$$
The four axioms are satisfied.

**Positive definiteness.** $\langle p, p \rangle = a_0^2 + 2a_1^2 + 3a_2^2 \ge 0$, and the sum is zero only when $a_0 = a_1 = a_2 = 0$, that is $p = 0$.

**Symmetry.** $\langle p, q \rangle = a_0b_0 + 2a_1b_1 + 3a_2b_2 = b_0a_0 + 2b_1a_1 + 3b_2a_2 = \langle q, p \rangle$.

**Additivity.** The coefficients of $p + q$ are $(a_0 + b_0, a_1 + b_1, a_2 + b_2)$, so
$$\langle p + q, r \rangle = (a_0 + b_0)c_0 + 2(a_1 + b_1)c_1 + 3(a_2 + b_2)c_2 = \langle p, r \rangle + \langle q, r \rangle.$$

**Homogeneity.** For a scalar $k$, $\langle kp, q \rangle = (ka_0)b_0 + 2(ka_1)b_1 + 3(ka_2)b_2 = k\langle p, q \rangle$.

b. The polynomial $x^2$ has coefficients $a_0 = 0$, $a_1 = 0$, $a_2 = 1$, so
$$\|x^2\| = \sqrt{\langle x^2, x^2 \rangle} = \sqrt{3}.$$

c. The polynomial $2 + x$ has coefficients $b_0 = 2$, $b_1 = 1$, $b_2 = 0$. Then
$$\langle x^2, 2 + x \rangle = 0 \cdot 2 + 2 \cdot 0 \cdot 1 + 3 \cdot 1 \cdot 0 = 0,$$
so yes, $x^2$ is orthogonal to $2 + x$.

The choice of weights is free, and (b) and (c) use the weights above. Other positive weights give other lengths, though here $2 + x$ has zero constant and linear coefficients combined with $x^2$ having only a quadratic coefficient, so the orthogonality answer does not depend on the weights.