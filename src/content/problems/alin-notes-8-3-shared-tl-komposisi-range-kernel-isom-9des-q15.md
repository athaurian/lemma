---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 15
question_label: "LATIHAN B"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 41)"
rubric_files: []
has_diagram: false
---

## Problem

B. Apa hubungan antara Kernel (T), Null(T), Null([T])? Juga hubungan antara Rank([T]), Range(T) dan Coll([T]), jika diberikan operator linier T dari ruang Euclid ke ruang Euclid.

## Hint

Write $T(x)$ as the matrix product $[T]x$ and translate each object into a statement about the standard matrix.

## Solution

Let $T : R^n \to R^n$ be a linear operator with standard matrix $[T]$, so $T(x) = [T]x$.

For the kernel side:

$$\operatorname{Kernel}(T) = \{x \in R^n : T(x) = 0\} = \{x \in R^n : [T]x = 0\} = \operatorname{Null}([T]).$$

So Kernel$(T)$, Null$(T)$ and Null$([T])$ all denote the same subspace: the kernel of $T$ is the null space of its standard matrix. Some texts use Null$(T)$ for the dimension (the nullity) instead, in which case Null$(T) = \dim(\operatorname{Kernel}(T))$.

For the range side:

$$\operatorname{Range}(T) = \{T(x) : x \in R^n\} = \{[T]x : x \in R^n\} = \operatorname{Coll}([T]),$$

the column space of the standard matrix. Its dimension is

$$\operatorname{Rank}([T]) = \dim(\operatorname{Coll}([T])) = \dim(\operatorname{Range}(T)) = \operatorname{rank}(T).$$

In short, Rank$([T])$ is the dimension of Range$(T) = \operatorname{Coll}([T])$, and the rank-nullity theorem relates the two sides by $\operatorname{rank}(T) + \operatorname{nullity}(T) = n$.
