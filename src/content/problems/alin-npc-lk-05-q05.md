---
id: "alin-npc-lk-05-q05"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 5
question_label: "A5"
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$, maka:

a. Matriks standar $[T]$ berordo =

b. $Null([T]) =$

c. Hubungan antara $Null([T])$ dan $Kernel([T])$?

d. $Null(T)$ adalah subruang dari?

e. $Range(T) =$

f. $Nulitas(T) + Rank(T) =$

g. $T$ satu-satu jika dan hanya jika?

## Hint

Fix the standard bases of $\mathbb{R}^n$ and $\mathbb{R}^m$, read $T$ as multiplication by an $m \times n$ matrix, and translate each notion into a property of that matrix.

## Solution

a. $[T]$ has order $m \times n$: it has $m$ rows and $n$ columns, and its columns are $T(e_{1}), \ldots, T(e_{n}) \in \mathbb{R}^{m}$.

b. $Null([T]) = \{x \in \mathbb{R}^{n} : [T]x = 0\}$, the solution set of the homogeneous system $[T]x = 0$.

c. $Null([T]) = Kernel(T)$. Both consist of the vectors of the domain that $T$ sends to $0$.

d. $Null(T)$ is a subspace of $\mathbb{R}^{n}$, the domain of $T$.

e. $Range(T) = \{T(x) : x \in \mathbb{R}^{n}\} = Coll([T])$, a subspace of $\mathbb{R}^{m}$.

f. $Nulitas(T) + Rank(T) = n = \dim(\mathbb{R}^{n})$, by the rank-nullity theorem.

g. $T$ is one-to-one if and only if $Kernel(T) = \{0\}$, equivalently $Null([T]) = \{0\}$, equivalently the columns of $[T]$ are linearly independent, equivalently $Rank(T) = n$. Also, $T$ is onto if and only if $Rank(T) = m$.
