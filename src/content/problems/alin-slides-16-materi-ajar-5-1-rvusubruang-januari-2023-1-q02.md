---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 2
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Ruang Vektor Umum deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 1: Ruang vektor $R$.

Himpunan bilangan nyata $R$, jumlahan dan perkalian bilangan nyata.

Mudah ditunjukkan bahwa 10 aksioma dipenuhi di $(R, +, \cdot)$. Jadi, $(R, +, \cdot)$ merupakan ruang vektor atas $R$.

- Bilangan nyata 3 adalah vektor di ruang vektor $R$.
- $11$ adalah vektor karena merupakan elemen ruang vektor $(R, +, \cdot)$.

## Hint

Every vector-space axiom for $R$ is one of the field axioms of the real numbers.

## Solution

The set is $R$ with the usual addition and multiplication of real numbers. For all $a, b, c, k, l \in R$:

1. Closure under addition: $a + b \in R$.
2. Commutativity: $a + b = b + a$.
3. Associativity: $a + (b + c) = (a + b) + c$.
4. Zero element: $a + 0 = a$ with $0 \in R$.
5. Additive inverse: $a + (-a) = 0$ with $-a \in R$.
6. Closure under scalar multiplication: $ka \in R$.
7. Distributivity over vector addition: $k(a + b) = ka + kb$.
8. Distributivity over scalar addition: $(k + l)a = ka + la$.
9. Associativity of scalar multiplication: $k(la) = (kl)a$.
10. Scalar identity: $1a = a$.

Each statement is a field axiom of the real numbers, so $(R, +, \cdot)$ is a vector space over $R$. In particular, $3$ and $11$ are vectors of this space, as the slide notes.
