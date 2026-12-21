---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 8
question_label: "Contoh 4"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 4: Ruang vektor $M_{2 \times 3}$.

$M^{2\times3}$ adalah himpunan semua matriks ber-ordo $2 \times 3$.

$$M^{2\times3} = \left\{ a : a = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{pmatrix},\ a_{ij} \in R \right\}$$

Operasi ($+$) didefinisikan sebagai berikut.

$$\mathbf{u} = \begin{pmatrix} u_{11} & u_{12} & u_{13} \\ u_{21} & u_{22} & u_{23} \end{pmatrix}, \quad \mathbf{v} = \begin{pmatrix} v_{11} & v_{12} & v_{13} \\ v_{21} & v_{22} & v_{23} \end{pmatrix}$$
$$\mathbf{u} + \mathbf{v} = \begin{pmatrix} u_{11} + v_{11} & u_{12} + v_{12} & u_{13} + v_{13} \\ u_{21} + v_{21} & u_{22} + v_{22} & u_{23} + v_{23} \end{pmatrix}$$

Operasi ($\cdot$) didefinisikan sebagai berikut.

$$k\mathbf{u} = k\begin{pmatrix} u_{11} & u_{12} & u_{13} \\ u_{21} & u_{22} & u_{23} \end{pmatrix} = \begin{pmatrix} ku_{11} & ku_{12} & ku_{13} \\ ku_{21} & ku_{22} & ku_{23} \end{pmatrix}$$

Elemen nol di $M^{2\times3}$: $\mathbf{0} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$.

Untuk membuktikan $M^{2\times3}$ adalah ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Every operation acts entry by entry, so each axiom reduces to the corresponding field axiom for the six real entries.

## Solution

Write $\mathbf{u} = (u_{ij})$, $\mathbf{v} = (v_{ij})$, $\mathbf{w} = (w_{ij})$ and $\mathbf{0} = (0)$.

1. Closed under addition: the entries $u_{ij} + v_{ij}$ are real numbers, so $\mathbf{u} + \mathbf{v} \in M^{2\times3}$.
2. Commutative: $u_{ij} + v_{ij} = v_{ij} + u_{ij}$ for every entry, so $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$.
3. Associative: $u_{ij} + (v_{ij} + w_{ij}) = (u_{ij} + v_{ij}) + w_{ij}$ for every entry.
4. Zero element: $\mathbf{u} + \mathbf{0} = (u_{ij} + 0) = (u_{ij}) = \mathbf{u}$.
5. Additive inverse: with $-\mathbf{u} = (-u_{ij})$, $\mathbf{u} + (-\mathbf{u}) = (u_{ij} - u_{ij}) = \mathbf{0}$.
6. Closed under scalar multiplication: the entries $ku_{ij}$ are real numbers, so $k\mathbf{u} \in M^{2\times3}$.
7. Distributive over vector addition: $k(u_{ij} + v_{ij}) = ku_{ij} + kv_{ij}$ for every entry, so $k(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + k\mathbf{v}$.
8. Distributive over scalar addition: $(k + l)u_{ij} = ku_{ij} + lu_{ij}$, so $(k + l)\mathbf{u} = k\mathbf{u} + l\mathbf{u}$.
9. Associative scalar multiplication: $k(lu_{ij}) = (kl)u_{ij}$, so $k(l\mathbf{u}) = (kl)\mathbf{u}$.
10. Scalar identity: $1u_{ij} = u_{ij}$, so $1\mathbf{u} = \mathbf{u}$.

All ten axioms are satisfied, so $M^{2\times3}$ is a vector space.
