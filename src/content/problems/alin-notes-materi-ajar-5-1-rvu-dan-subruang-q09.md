---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 9
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 31)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 5: Ruang vektor $D^{3\times3}$.

$D^{3\times3}$ adalah himpunan semua matriks diagonal ber-ordo $3 \times 3$.

$$V = \left\{ a : a = \begin{pmatrix} a_{11} & 0 & 0 \\ 0 & a_{22} & 0 \\ 0 & 0 & a_{33} \end{pmatrix},\ a_{ii} \in R \right\}$$

Operasi ($+$) didefinisikan sebagai berikut.

$$\mathbf{u} = \begin{pmatrix} u_{11} & 0 & 0 \\ 0 & u_{22} & 0 \\ 0 & 0 & u_{33} \end{pmatrix}, \quad \mathbf{v} = \begin{pmatrix} v_{11} & 0 & 0 \\ 0 & v_{22} & 0 \\ 0 & 0 & v_{33} \end{pmatrix}$$
$$\mathbf{u} + \mathbf{v} = \begin{pmatrix} u_{11} + v_{11} & 0 & 0 \\ 0 & u_{22} + v_{22} & 0 \\ 0 & 0 & u_{33} + v_{33} \end{pmatrix}$$

Operasi ($\cdot$) didefinisikan sebagai berikut.

$$k\mathbf{u} = k\begin{pmatrix} u_{11} & 0 & 0 \\ 0 & u_{22} & 0 \\ 0 & 0 & u_{33} \end{pmatrix} = \begin{pmatrix} ku_{11} & 0 & 0 \\ 0 & ku_{22} & 0 \\ 0 & 0 & ku_{33} \end{pmatrix}$$

Elemen nol di $D^{3\times3}$: $\mathbf{0} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$.

Untuk membuktikan $D^{3\times3}$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

A sum of diagonal matrices or a scalar times a diagonal matrix stays diagonal, and the remaining axioms are inherited entry by entry from the real numbers.

## Solution

Write $\mathbf{u} = \operatorname{diag}(u_{11}, u_{22}, u_{33})$, $\mathbf{v} = \operatorname{diag}(v_{11}, v_{22}, v_{33})$, $\mathbf{w} = \operatorname{diag}(w_{11}, w_{22}, w_{33})$ and $\mathbf{0} = \operatorname{diag}(0,0,0)$.

1. Closed under addition: $\mathbf{u} + \mathbf{v} = \operatorname{diag}(u_{11} + v_{11}, u_{22} + v_{22}, u_{33} + v_{33}) \in D^{3\times3}$.
2. Commutative: $\mathbf{u} + \mathbf{v} = \operatorname{diag}(u_{ii} + v_{ii}) = \operatorname{diag}(v_{ii} + u_{ii}) = \mathbf{v} + \mathbf{u}$.
3. Associative: $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \operatorname{diag}(u_{ii} + v_{ii} + w_{ii}) = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
4. Zero element: $\mathbf{u} + \mathbf{0} = \operatorname{diag}(u_{ii} + 0) = \mathbf{u}$.
5. Additive inverse: with $-\mathbf{u} = \operatorname{diag}(-u_{11}, -u_{22}, -u_{33})$, $\mathbf{u} + (-\mathbf{u}) = \operatorname{diag}(0,0,0) = \mathbf{0}$.
6. Closed under scalar multiplication: $k\mathbf{u} = \operatorname{diag}(ku_{11}, ku_{22}, ku_{33}) \in D^{3\times3}$.
7. Distributive over vector addition: $k(\mathbf{u} + \mathbf{v}) = \operatorname{diag}(k(u_{ii} + v_{ii})) = \operatorname{diag}(ku_{ii} + kv_{ii}) = k\mathbf{u} + k\mathbf{v}$.
8. Distributive over scalar addition: $(k + l)\mathbf{u} = \operatorname{diag}((k + l)u_{ii}) = \operatorname{diag}(ku_{ii} + lu_{ii}) = k\mathbf{u} + l\mathbf{u}$.
9. Associative scalar multiplication: $k(l\mathbf{u}) = \operatorname{diag}(klu_{ii}) = (kl)\mathbf{u}$.
10. Scalar identity: $1\mathbf{u} = \operatorname{diag}(1u_{ii}) = \mathbf{u}$.

All ten axioms are satisfied, so $D^{3\times3}$ is a vector space.
