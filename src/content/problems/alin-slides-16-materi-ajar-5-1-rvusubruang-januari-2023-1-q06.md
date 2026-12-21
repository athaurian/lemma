---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 6
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 25-29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "The slide writes $V$ for the set of diagonal matrices on p. 25, although the example is $D_{3\\times3}$."
  - "The slide's axiom-3 calculation on p. 28 prints $w_{11}$ where $w_{22}$ belongs; the solution here uses the correct index."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 5: Ruang vektor $D_{3\times3}$.

$D_{3\times3}$ adalah himpunan semua matriks diagonal ber-ordo $3\times3$.

$$V = \left\{ a : a = \begin{pmatrix} a_{11} & 0 & 0 \\ 0 & a_{22} & 0 \\ 0 & 0 & a_{33} \end{pmatrix},\ a_{ii} \in R \right\}$$

Operasi ($+$) didefinisikan sebagai berikut:

$$\mathbf{u} = \begin{pmatrix} u_{11} & 0 & 0 \\ 0 & u_{22} & 0 \\ 0 & 0 & u_{33} \end{pmatrix}, \quad \mathbf{v} = \begin{pmatrix} v_{11} & 0 & 0 \\ 0 & v_{22} & 0 \\ 0 & 0 & v_{33} \end{pmatrix}$$

$$\mathbf{u} + \mathbf{v} = \begin{pmatrix} u_{11} + v_{11} & 0 & 0 \\ 0 & u_{22} + v_{22} & 0 \\ 0 & 0 & u_{33} + v_{33} \end{pmatrix}$$

Operasi ($\cdot$) didefinisikan sebagai berikut:

$$k\mathbf{u} = k\begin{pmatrix} u_{11} & 0 & 0 \\ 0 & u_{22} & 0 \\ 0 & 0 & u_{33} \end{pmatrix} = \begin{pmatrix} ku_{11} & 0 & 0 \\ 0 & ku_{22} & 0 \\ 0 & 0 & ku_{33} \end{pmatrix}$$

Elemen nol di $D_{3\times3}$: $\mathbf{0} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$.

Untuk membuktikan $D_{3\times3}$ ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

A sum of diagonal matrices, or a scalar times a diagonal matrix, stays diagonal, and the remaining axioms are inherited entry by entry from the real numbers.

## Solution

Write $\mathbf{u} = \operatorname{diag}(u_{11}, u_{22}, u_{33})$, $\mathbf{v} = \operatorname{diag}(v_{11}, v_{22}, v_{33})$, $\mathbf{w} = \operatorname{diag}(w_{11}, w_{22}, w_{33})$ and $\mathbf{0} = \operatorname{diag}(0, 0, 0)$. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): $\mathbf{u} + \mathbf{v} = \operatorname{diag}(u_{11} + v_{11},\ u_{22} + v_{22},\ u_{33} + v_{33})$ has zero off-diagonal entries, so it lies in $D_{3\times3}$.
2. Axiom 6 (closure under scalar multiplication): $k\mathbf{u} = \operatorname{diag}(ku_{11},\ ku_{22},\ ku_{33})$ also has zero off-diagonal entries, so it lies in $D_{3\times3}$.
3. Axiom 4 (zero element): $\mathbf{0} + \mathbf{u} = \operatorname{diag}(0 + u_{ii}) = \mathbf{u}$.
4. Axiom 10 (scalar identity): $1\mathbf{u} = \operatorname{diag}(1 \cdot u_{ii}) = \mathbf{u}$.
5. Axiom 5 (additive inverse): $-\mathbf{u} = \operatorname{diag}(-u_{11}, -u_{22}, -u_{33})$ and $\mathbf{u} + (-\mathbf{u}) = \operatorname{diag}(u_{ii} - u_{ii}) = \mathbf{0}$.
6. Axiom 2 (commutativity): $\mathbf{u} + \mathbf{v} = \operatorname{diag}(u_{ii} + v_{ii}) = \operatorname{diag}(v_{ii} + u_{ii}) = \mathbf{v} + \mathbf{u}$.
7. Axiom 3 (associativity): $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \operatorname{diag}(u_{ii} + v_{ii} + w_{ii}) = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $k(\mathbf{u} + \mathbf{v}) = \operatorname{diag}(k(u_{ii} + v_{ii})) = \operatorname{diag}(ku_{ii} + kv_{ii}) = k\mathbf{u} + k\mathbf{v}$.
9. Axiom 8 (distributivity of scalar addition over a vector): $(k + l)\mathbf{u} = \operatorname{diag}((k + l)u_{ii}) = \operatorname{diag}(ku_{ii} + lu_{ii}) = k\mathbf{u} + l\mathbf{u}$.
10. Axiom 9 (associativity of scalar multiplication): $k(l\mathbf{u}) = \operatorname{diag}(k(lu_{ii})) = \operatorname{diag}((kl)u_{ii}) = (kl)\mathbf{u}$.

All ten axioms are satisfied, so $D_{3\times3}$ is a vector space over $R$.
