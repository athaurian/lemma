---
id: "alin-npc-lk-05-q19"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 2
question_label: "B2"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (pp. 3-4)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $\boldsymbol{p} = a_{0} + a_{1}x + a_{2}x^{2}$, $\boldsymbol{q} = b_{0} + b_{1}x + b_{2}x^{2}$, dan $\boldsymbol{r} = c_{0} + c_{1}x + c_{2}x^{2}$ adalah sembarang vektor-vektor di $P^{2}$.

a. Berikan contoh hasil kali dalam berbobot di $P^{2}$ dan tunjukkan fungsi tersebut memenuhi seluruh aksioma hasil kali dalam

b. Berdasarkan jawaban (a), hitung panjang vektor $x^{2}$

c. Berdasarkan jawaban (a), apakah $x^{2}$ ortogonal dengan $2 + x$?

d. Apabila diberikan $H = \{p(x) = a + bx^{2} \mid a, b \in \mathbb{R}\}$, tentukan $H^{\perp}$. Jelaskan!

## Hint

A weighted inner product on $P^{2}$ can weight the coefficients: $\langle p,q \rangle = w_{0}a_{0}b_{0} + w_{1}a_{1}b_{1} + w_{2}a_{2}b_{2}$ with $w_{i} > 0$. Check the axioms, then use the definitions of length, orthogonality and orthogonal complement.

## Solution

**a.** Choose the weights $w_{0} = 1$, $w_{1} = 2$, $w_{2} = 3$ and define
$$\langle p, q \rangle = a_{0}b_{0} + 2a_{1}b_{1} + 3a_{2}b_{2}.$$
It satisfies all four axioms:

1. Positivity: $\langle p,p \rangle = a_{0}^{2} + 2a_{1}^{2} + 3a_{2}^{2} \ge 0$, and it equals 0 only when $a_{0} = a_{1} = a_{2} = 0$, that is, $p = 0$.
2. Symmetry: $\langle p,q \rangle = \sum_{i} w_{i}a_{i}b_{i} = \sum_{i} w_{i}b_{i}a_{i} = \langle q,p \rangle$.
3. Additivity: the coefficients of $p + q$ are $a_{i} + b_{i}$, so $\langle p + q, r \rangle = \sum_{i} w_{i}(a_{i} + b_{i})c_{i} = \langle p,r \rangle + \langle q,r \rangle$.
4. Homogeneity: $\langle kp, q \rangle = \sum_{i} w_{i}(ka_{i})b_{i} = k\sum_{i} w_{i}a_{i}b_{i} = k\langle p,q \rangle$.

**b.** The vector $x^{2}$ has coefficients $(0,0,1)$, so
$$\|x^{2}\| = \sqrt{\langle x^{2}, x^{2} \rangle} = \sqrt{3 \cdot 1^{2}} = \sqrt{3}.$$

**c.** The vector $2 + x$ has coefficients $(2,1,0)$, so
$$\langle x^{2}, 2 + x \rangle = 1 \cdot 0 \cdot 2 + 2 \cdot 0 \cdot 1 + 3 \cdot 1 \cdot 0 = 0.$$
Yes, $x^{2}$ is orthogonal to $2 + x$.

**d.** A polynomial $q = c_{0} + c_{1}x + c_{2}x^{2}$ lies in $H^{\perp}$ exactly when $\langle q, h \rangle = 0$ for every $h = a + bx^{2} \in H$. Taking $h = 1$ gives $c_{0} = 0$, and taking $h = x^{2}$ gives $3c_{2} = 0$, so $c_{2} = 0$. The coefficient $c_{1}$ is free, hence
$$H^{\perp} = \{c_{1}x : c_{1} \in \mathbb{R}\} = \operatorname{span}\{x\}.$$
Indeed $H = \operatorname{span}\{1, x^{2}\}$, and the monomials $1, x, x^{2}$ are mutually orthogonal under this weighted inner product, so the orthogonal complement of the plane spanned by $1$ and $x^{2}$ is the line spanned by $x$.
