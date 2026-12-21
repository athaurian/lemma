---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 19
question_label: "Post-test B"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 37)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The source statement is split into two sentences to avoid the printed semicolon."
---

## Problem

Post-test B

Apa hubungan antara $\operatorname{Kernel}(T)$, $\operatorname{Null}(T)$, dan $\operatorname{Null}([T])$? Juga, apa hubungan antara $\operatorname{Rank}([T])$, $\operatorname{Range}(T)$, dan $\operatorname{Coll}([T])$, jika diberikan operator linear $T$ dari ruang Euclid ke ruang Euclid?

## Hint

For an operator on $\mathbb{R}^n$, $T(\mathbf{x}) = [T]\mathbf{x}$. Translate each set into the language of the standard matrix and remember that the dimension of the column space is the rank.

## Solution

Let $T: \mathbb{R}^n \to \mathbb{R}^n$ be a linear operator with standard matrix $[T]$, so $T(\mathbf{x}) = [T]\mathbf{x}$.

- **Kernel, Null, and Null([T]).** These are three names for the same subspace,
  $$\operatorname{Kernel}(T) = \operatorname{Null}(T) = \operatorname{Null}([T]) = \left\{\mathbf{x} \in \mathbb{R}^n : T(\mathbf{x}) = [T]\mathbf{x} = \mathbf{0}\right\}.$$
  The kernel of $T$ is the null space of its standard matrix, and "Null" is just a shorter name for it.

- **Rank, Range, and Coll.** The range of $T$ is the set of all outputs $T(\mathbf{x}) = [T]\mathbf{x}$, which is exactly the column space of $[T]$,
  $$\operatorname{Range}(T) = \operatorname{Coll}([T]) = \left\{[T]\mathbf{x} : \mathbf{x} \in \mathbb{R}^n\right\}.$$
  Taking dimensions gives
  $$\operatorname{Rank}([T]) = \dim\left(\operatorname{Coll}([T])\right) = \dim\left(\operatorname{Range}(T)\right) = \operatorname{rank}(T).$$
  The rank of the matrix is the dimension of this common space.

Together they satisfy the rank-nullity theorem, $\operatorname{rank}(T) + \operatorname{nulitas}(T) = n$.
