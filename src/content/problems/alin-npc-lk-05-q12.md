---
id: "alin-npc-lk-05-q12"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 12
question_label: "B3"
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

$T$ adalah transformasi linear di ruang Euclid, maka $Coll([T]) = Range(T)$.

**Benar/Salah**

Alasan/penjelasan:

## Hint

Write $T(x) = [T]x$ and compare the two sets as sets of all linear combinations of the columns of $[T]$.

## Solution

**BENAR.**

Let $[T]$ be the standard matrix of $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$, so $T(x) = [T]x$ for every $x \in \mathbb{R}^{n}$. Then
$$Range(T) = \{T(x) : x \in \mathbb{R}^{n}\} = \{[T]x : x \in \mathbb{R}^{n}\} = Coll([T]).$$
The last equality holds because $\{[T]x : x \in \mathbb{R}^{n}\}$ is exactly the set of all linear combinations of the columns of $[T]$, which is the definition of the column space.
