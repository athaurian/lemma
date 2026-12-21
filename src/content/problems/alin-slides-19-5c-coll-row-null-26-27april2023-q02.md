---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 2
question_label: "Berapa dimensi {0}?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 7-9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide conceptual question from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Berapa dimensi $\{0\}$?

$\{0\} = \operatorname{span}(\{0\})$

$\{0\}$ bergantung linear

$\{0\}$ bukan basis dari ruang vektor $\{0\}$

B/S: basis $\{0\}$ adalah $\emptyset$ (himpunan kosong)

## Hint

The dimension of a vector space is the number of vectors in a basis. Check which subsets of $\{0\}$ are linearly independent and still span the space.

## Solution

The only vector in the space $\{0\}$ is the zero vector. A subset that contains $\mathbf{0}$ is linearly dependent, so $\{0\}$ itself is dependent and cannot be a basis. The only remaining subset is the empty set.

- $\emptyset$ is linearly independent: the condition that a linear combination of its elements equals $\mathbf{0}$ has no vectors to satisfy, so it is true vacuously with all coefficients zero.
- $\emptyset$ spans $\{0\}$: by convention the span of the empty set is $\{0\}$, the smallest subspace, and indeed every vector of $\{0\}$ (namely $\mathbf{0}$) is a (trivial) linear combination of elements of $\emptyset$.

Hence $\emptyset$ is a basis of $\{0\}$, so the statement "basis $\{0\}$ adalah $\emptyset$" is **benar (B)**, and

$$\dim(\{0\}) = 0.$$

The line "ruang vektor $\{0\}$ tidak mempunyai basis" on the slide is best read as "no basis made of nonzero vectors": $\{0\}$ has no basis containing the zero vector, but with the standard convention $\operatorname{span}(\emptyset) = \{0\}$ the empty set is a basis. This is also the $n = 0$ case of the rank-nullity relation $\operatorname{rank}(A) + \operatorname{nulitas}(A) = n$.
