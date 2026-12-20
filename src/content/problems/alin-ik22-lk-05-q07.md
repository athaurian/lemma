---
id: "alin-ik22-lk-05-q07"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 7
question_label: "7"
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The second set in part (a) is printed as W1, but it must be W2. It is transcribed verbatim and treated as W2 in the solution."
---

## Problem

Dua subruang $W_1$ dan $W_2$ dikatakan saling ortogonal komplemen jika dan hanya jika ………………………………………………………… ditulis ………………

Selidiki ortogonalitas komplemen antara dua subruang berikut:

a. $W_1 = \{(2a, -2a, 0)|a \in \mathbb{R}\}$ dan $W_1 = \{(b, b, 1)|b \in \mathbb{R}\}$

b. Berikan contoh dua subruang Euclid $\mathbb{R}^5$ yang saling ortogonal komplemen. Jelaskan.

c. Jika $W$ adalah himpunan semua vektor pada sumbu-$x$ di $\mathbb{R}^2$, tentukan orthogonal komplemennya.

## Hint

Two subspaces are orthogonal complements when they are orthogonal and together fill the whole space, equivalently when one is the orthogonal complement of the other. Check whether the given sets are subspaces at all before comparing dimensions.

## Solution

Definition. Two subspaces $W_1$ and $W_2$ of $V$ are orthogonal complements when $W_1 \cap W_2 = \{0\}$ and $W_1 + W_2 = V$. This is the same as requiring that every vector of $W_1$ is orthogonal to every vector of $W_2$ and that $W_1 + W_2 = V$. It is written $V = W_1 \oplus W_2$, and equivalently $W_2 = W_1^{\perp}$.

a. The second set is printed as $W_1$, but it must be $W_2$, and it is treated as $W_2$ below. Write $W_1 = \operatorname{span}\{(1,-1,0)\}$ and $W_2 = \{(b,b,1) : b \in \mathbb{R}\}$. For all $a$ and $b$,
$$\langle (2a,-2a,0), (b,b,1) \rangle = 2ab - 2ab + 0 = 0,$$
so the two sets are mutually orthogonal. They are still not orthogonal complements.

- $W_2$ is not a subspace: $(0,0,0) \notin W_2$, since the third coordinate of every element of $W_2$ is $1$.
- $W_1 + W_2 = \{(2a + b, -2a + b, 1)\} = \{(x,y,1) : x, y \in \mathbb{R}\}$, a plane, not all of $\mathbb{R}^3$.
- $W_1^{\perp} = \{(x,y,z) : x - y = 0\} = \operatorname{span}\{(1,1,0), (0,0,1)\}$ has dimension $2$, while $W_2$ is only the affine line $(0,0,1) + \operatorname{span}\{(1,1,0)\}$ inside that plane.

So $W_2 \neq W_1^{\perp}$, and the pair is not a pair of orthogonal complements.

b. In $\mathbb{R}^5$ take $W_1 = \operatorname{span}\{e_1, e_2\}$ and $W_2 = \operatorname{span}\{e_3, e_4, e_5\}$, where $e_i$ is the $i$-th standard basis vector. A vector of $W_1$ has the form $(x_1, x_2, 0, 0, 0)$ and a vector of $W_2$ has the form $(0, 0, x_3, x_4, x_5)$, so their dot product is $0$. Also $W_1 \cap W_2 = \{0\}$, since a vector in both has all five coordinates zero, and
$$(x_1, x_2, x_3, x_4, x_5) = (x_1, x_2, 0, 0, 0) + (0, 0, x_3, x_4, x_5)$$
shows that $W_1 + W_2 = \mathbb{R}^5$. Hence $\mathbb{R}^5 = W_1 \oplus W_2$.

c. $W = \{(t,0) : t \in \mathbb{R}\}$ is the $x$-axis in $\mathbb{R}^2$. A vector $(x,y)$ is orthogonal to every $(t,0)$ exactly when $xt = 0$ for every $t$, that is $x = 0$. So $W^{\perp} = \{(0,y) : y \in \mathbb{R}\}$, the $y$-axis.