---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 14
question_label: "Latihan"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Setiap himp vektor terdiri dari n vektor adalah basis"
  - key: "b"
    text: "Setiap himp vektor terdiri dari n vektor yang bebas linear adalah basis"
  - key: "c"
    text: "Setiap himp vektor terdiri dari n vektor yang merentang V adalah basis"
  - key: "d"
    text: "Basis dari V adalah perentang minimal (banyaknya vektor n)"
  - key: "e"
    text: "Basis dari V adalah himpunan bebas linear maksimal"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

$V$ ruang vektor berdimensi $n$

Mana pernyataan berikut ini yang SALAH

**a.** Setiap himp vektor terdiri dari $n$ vektor adalah basis

**b.** Setiap himp vektor terdiri dari $n$ vektor yang bebas linear adalah basis

**c.** Setiap himp vektor terdiri dari $n$ vektor yang merentang $V$ adalah basis

**d.** Basis dari $V$ adalah perentang minimal (banyaknya vektor $n$)

**e.** Basis dari $V$ adalah himpunan bebas linear maksimal

## Hint

In an $n$-dimensional space, $n$ vectors are a basis exactly when they are independent, and exactly when they span. Look for the statement that omits one of those conditions.

## Solution

The false statement is **a**.

- **a is false.** In $\mathbb{R}^2$ with $n = 2$, the set $\{(1,0),(1,0)\}$ consists of two vectors but is dependent and spans only the $x$-axis, so it is not a basis.
- **b is true.** If $n$ vectors in an $n$-dimensional space are independent, they span the space, so they form a basis.
- **c is true.** If $n$ vectors span an $n$-dimensional space, they must be independent: a spanning set that was dependent could be reduced to fewer than $n$ vectors that still span, contradicting the dimension $n$.
- **d is true.** A basis is a spanning set from which no vector can be removed without losing the span, and it has exactly $n$ vectors.
- **e is true.** A basis is a maximal linearly independent set: adding any further vector makes it dependent, since every vector is already in the span.

The handwritten marks on the slide put "Benar" next to statements d and e, consistent with the analysis above.
