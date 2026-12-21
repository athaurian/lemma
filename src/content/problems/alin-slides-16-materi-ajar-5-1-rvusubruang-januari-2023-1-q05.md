---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 5
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 20-24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "The slide's axiom-3 calculation on p. 23 prints $w_{23}$ where $w_{13}$ belongs; the solution here uses the correct index."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 4: Ruang vektor $M_{2\times3}$.

$M_{2\times3}$ adalah himpunan semua matriks ber-ordo $2\times3$.

$$M_{2\times3} = \left\{ a : a = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{pmatrix},\ a_{ij} \in R \right\}$$

Operasi ($+$) didefinisikan sebagai berikut:

$$\mathbf{u} = \begin{pmatrix} u_{11} & u_{12} & u_{13} \\ u_{21} & u_{22} & u_{23} \end{pmatrix}, \quad \mathbf{v} = \begin{pmatrix} v_{11} & v_{12} & v_{13} \\ v_{21} & v_{22} & v_{23} \end{pmatrix}$$

$$\mathbf{u} + \mathbf{v} = \begin{pmatrix} u_{11} + v_{11} & u_{12} + v_{12} & u_{13} + v_{13} \\ u_{21} + v_{21} & u_{22} + v_{22} & u_{23} + v_{23} \end{pmatrix}$$

Operasi ($\cdot$) didefinisikan sebagai berikut:

$$k\mathbf{u} = k\begin{pmatrix} u_{11} & u_{12} & u_{13} \\ u_{21} & u_{22} & u_{23} \end{pmatrix} = \begin{pmatrix} ku_{11} & ku_{12} & ku_{13} \\ ku_{21} & ku_{22} & ku_{23} \end{pmatrix}$$

Elemen nol di $M_{2\times3}$: $\mathbf{0} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$.

Untuk membuktikan $M_{2\times3}$ adalah ruang vektor, kesepuluh aksioma harus dipenuhi.

## Hint

Both operations act entry by entry, so each axiom reduces to the corresponding field axiom for the six real entries.

## Solution

Write $\mathbf{u} = (u_{ij})$, $\mathbf{v} = (v_{ij})$, $\mathbf{w} = (w_{ij})$ and $\mathbf{0} = (0)$ for $2 \times 3$ matrices. The slide verifies the axioms in the following order.

1. Axiom 1 (closure under addition): every entry $u_{ij} + v_{ij}$ is a real number, so $\mathbf{u} + \mathbf{v}$ is again a $2 \times 3$ matrix.
2. Axiom 6 (closure under scalar multiplication): every entry $ku_{ij}$ is a real number, so $k\mathbf{u}$ is again a $2 \times 3$ matrix.
3. Axiom 4 (zero element): $\mathbf{u} + \mathbf{0} = (u_{ij} + 0) = (u_{ij}) = \mathbf{u}$, and likewise $\mathbf{0} + \mathbf{u} = \mathbf{u}$.
4. Axiom 10 (scalar identity): $1\mathbf{u} = (1u_{ij}) = (u_{ij}) = \mathbf{u}$.
5. Axiom 5 (additive inverse): with $-\mathbf{u} = (-u_{ij})$, $\mathbf{u} + (-\mathbf{u}) = (u_{ij} - u_{ij}) = \mathbf{0}$.
6. Axiom 2 (commutativity): $u_{ij} + v_{ij} = v_{ij} + u_{ij}$ entrywise, so $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$.
7. Axiom 3 (associativity): entrywise, $u_{ij} + (v_{ij} + w_{ij}) = (u_{ij} + v_{ij}) + w_{ij}$.
8. Axiom 7 (distributivity of scalar multiplication over vector addition): $k(u_{ij} + v_{ij}) = ku_{ij} + kv_{ij}$ entrywise, so $k(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + k\mathbf{v}$.
9. Axiom 8 (distributivity of scalar addition over a vector): $(k + l)u_{ij} = ku_{ij} + lu_{ij}$ entrywise, so $(k + l)\mathbf{u} = k\mathbf{u} + l\mathbf{u}$.
10. Axiom 9 (associativity of scalar multiplication): $k(lu_{ij}) = (kl)u_{ij}$ entrywise, so $k(l\mathbf{u}) = (kl)\mathbf{u}$.

All ten axioms are satisfied, so $M_{2\times3}$ is a vector space over $R$.
