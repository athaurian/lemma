---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 15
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 57)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah $(M^{n \times n}, +, \cdot)$ ruang vektor atas $R$?

## Hint

Repeat the entrywise argument used for $M^{2\times3}$, with $n$ rows and $n$ columns.

## Solution

Yes. $M^{n\times n}$, the set of all $n \times n$ matrices with real entries, is a vector space over $R$ under the usual entrywise addition and scalar multiplication.

The zero matrix belongs to the set, and sums and scalar multiples of $n \times n$ matrices are again $n \times n$ matrices. Each of the ten axioms reduces to the corresponding field axiom for every entry: for example $u_{ij} + v_{ij} = v_{ij} + u_{ij}$ gives commutativity, and $k(u_{ij} + v_{ij}) = ku_{ij} + kv_{ij}$ gives distributivity.
