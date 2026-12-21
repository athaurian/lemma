---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 14
question_label: "Latihan 1 no. 1"
points: null
language: "id"
topics:
  - "vector-spaces"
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

Diberikan $Z$: himpunan semua bilangan bulat. Apakah $(Z, +, \cdot)$ merupakan ruang vektor?

## Hint

Look for a real scalar whose product with an integer is no longer an integer.

## Solution

No, $(Z, +, \cdot)$ is not a vector space over $R$. It is not closed under scalar multiplication: $5 \in Z$, but with the scalar $\frac{1}{3} \in R$,

$$\frac{1}{3} \cdot 5 = \frac{5}{3} \notin Z.$$

Axiom 6 (closure under scalar multiplication) fails, so $Z$ with the usual operations is not a vector space over $R$.
