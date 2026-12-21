---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 14
question_label: "Nol, null, nulitas, empty set"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide conceptual question from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Jelaskan masing-masing:

- Nol
- null
- nulitas
- himpunan kosong

## Hint

These are four different notions. "Nol" is an element, "null" is a set attached to a matrix, "nulitas" is a number, and "himpunan kosong" is the set with no elements.

## Solution

**Nol** is the zero vector $\mathbf{0}$, the additive identity of a vector space: the unique element with $\mathbf{v} + \mathbf{0} = \mathbf{v}$ for every $\mathbf{v}$. It is an element, not a set. Examples:

- $(0, 0)$ in $\mathbb{R}^{2}$
- the zero polynomial
- the zero matrix

**Null** refers to the null space of a matrix, $\operatorname{Null}(A) = \{\mathbf{x} : A\mathbf{x} = \mathbf{0}\}$. It is a subspace of $\mathbb{R}^{n}$ (for $A$ with $n$ columns) and it always contains $\mathbf{0}$, so it is never empty.

**Nulitas** (nullity) is the dimension of the null space,

$$\operatorname{nulitas}(A) = \dim \operatorname{Null}(A) = n - \operatorname{rank}(A),$$

which equals the number of free parameters in the general solution of $A\mathbf{x} = \mathbf{0}$. It is a nonnegative integer.

**Himpunan kosong** is the empty set $\emptyset$, the set with no elements. It is different from $\{\mathbf{0}\}$: the empty set has $0$ elements while $\{\mathbf{0}\}$ has one. By convention $\operatorname{span}(\emptyset) = \{\mathbf{0}\}$, and $\emptyset$ is a basis of the zero space $\{\mathbf{0}\}$, which is why $\dim\{\mathbf{0}\} = 0$.

In short: $\mathbf{0}$ is a vector and $\emptyset$ is the empty set. $\operatorname{Null}(A)$ is a subspace, and $\operatorname{nulitas}(A)$ is its dimension.
