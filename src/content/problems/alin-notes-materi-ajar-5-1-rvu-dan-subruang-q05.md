---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 5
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 1: Ruang vektor $R$.

Himpunan bilangan nyata $R$, jumlahan dan perkalian bilangan nyata. Tunjukkan bahwa 10 aksioma ruang vektor dipenuhi di $(R, +, \cdot)$, sehingga $(R, +, \cdot)$ merupakan ruang vektor atas $R$.

## Hint

Every vector-space axiom for $R$ is one of the field axioms of the real numbers.

## Solution

The set is $R$ with the usual addition and multiplication of real numbers. For all $a, b, c, k, l \in R$:

1. $a + b \in R$ (closure under addition).
2. $a + b = b + a$.
3. $a + (b + c) = (a + b) + c$.
4. $a + 0 = a$ with $0 \in R$.
5. $a + (-a) = 0$ with $-a \in R$.
6. $ka \in R$ (closure under scalar multiplication).
7. $k(a + b) = ka + kb$.
8. $(k + l)a = ka + la$.
9. $k(la) = (kl)a$.
10. $1a = a$.

Every statement is one of the field axioms of the real numbers, so $(R, +, \cdot)$ is a vector space over $R$. For example $3$ and $11$ are vectors in this space.
