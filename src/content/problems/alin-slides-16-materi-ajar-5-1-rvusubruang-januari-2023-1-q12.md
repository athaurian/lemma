---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 12
question_label: "Latihan 1 no. 2"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Ruang Vektor Umum deck. The slide prints the short answer 'Jawaban 2. Ya' but no worked solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Apakah $(M^{n\times n}, +, \cdot)$ ruang vektor atas $R$?

## Hint

Matrix addition and scalar multiplication act on each of the $n^2$ entries separately, so the ten axioms come entry by entry from those of $R$.

## Solution

Yes. Let $M_{n\times n}$ be the set of $n \times n$ real matrices with the usual addition and scalar multiplication, and write $\mathbf{u} = (u_{ij})$, $\mathbf{v} = (v_{ij})$, $\mathbf{w} = (w_{ij})$ and $\mathbf{0} = (0)$.

1. Closure under addition: $u_{ij} + v_{ij} \in R$, so $\mathbf{u} + \mathbf{v} \in M_{n\times n}$.
2. Commutativity: $u_{ij} + v_{ij} = v_{ij} + u_{ij}$ entrywise.
3. Associativity: $u_{ij} + (v_{ij} + w_{ij}) = (u_{ij} + v_{ij}) + w_{ij}$ entrywise.
4. Zero element: $\mathbf{u} + \mathbf{0} = (u_{ij} + 0) = \mathbf{u}$.
5. Additive inverse: with $-\mathbf{u} = (-u_{ij})$, $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$.
6. Closure under scalar multiplication: $ku_{ij} \in R$, so $k\mathbf{u} \in M_{n\times n}$.
7. Distributivity over vector addition: $k(u_{ij} + v_{ij}) = ku_{ij} + kv_{ij}$ entrywise.
8. Distributivity over scalar addition: $(k + l)u_{ij} = ku_{ij} + lu_{ij}$ entrywise.
9. Associativity of scalar multiplication: $k(lu_{ij}) = (kl)u_{ij}$ entrywise.
10. Scalar identity: $1u_{ij} = u_{ij}$ entrywise.

All ten axioms are satisfied, so $(M_{n\times n}, +, \cdot)$ is a vector space over $R$. The slide reaches the same conclusion: "Jawaban 2. Ya".
