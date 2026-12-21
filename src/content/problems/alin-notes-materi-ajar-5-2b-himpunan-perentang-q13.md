---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 13
question_label: "{0}"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 26)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The handwritten notes say {0} has no basis and that its dimension is defined to be 0 for consistency; under the standard convention the empty set is a basis of {0}, which gives dim({0}) = 0."
---

## Problem

$\{0\}$

Tentukan basis dan dimensi ruang vektor $\{0\}$

**1.** $\operatorname{Span}(\{0\}) = \{0\}$?

**2.** $\{0\}$ bebas linear?

## Hint

Check the two conditions for a basis: linear independence and spanning. The zero vector behaves badly for independence.

## Solution

**1.** Yes. The only linear combination of the zero vector is a scalar times it, and $a \cdot 0 = 0$ for every $a$. Hence $\operatorname{Span}(\{0\}) = \{0\}$, as written on the slide: $\{0\}$ spans $\{0\}$.

**2.** No. A set that contains the zero vector is linearly dependent, because $1 \cdot 0 = 0$ is a nontrivial combination that equals the zero vector. The slide's handwritten answer is "tidak", with the explanation that $\{0\}$ is linearly dependent.

A basis must be independent and span, which means $\{0\}$ is not a basis. The empty set is independent (it has no nontrivial combination to check) and spans $\{0\}$ by convention. Therefore the empty set is a basis of $\{0\}$ and

$$\dim(\{0\}) = 0.$$

The handwritten notes on the slide say $\{0\}$ has no basis and that its dimension is defined to be $0$ "untuk menjaga konsistensi matematika". The dimension $0$ agrees with the standard convention, which takes the empty set as the basis.
