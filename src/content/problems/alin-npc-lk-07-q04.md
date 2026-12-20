---
id: "alin-npc-lk-07-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (pp. 5-6)"
has_diagram: false
---

## Problem

4. Diketahui suatu transformasi linear pada ruang Euclid adalah $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$. Tentukan:

a. Ordo dari matriks standar $[T]$ adalah …

b. $Null(T)$ adalah …

c. $Kernel(T)$ adalah …

d. $Range(T)$ adalah …

e. Hubungan antara $Null(T)$ dengan $Kernel(T)$ adalah …

f. $Null(T)$ merupakan subruang dari …

g. $Range(T)$ merupakan subruang dari …

h. $Nulitas(T)$ adalah …

i. $Rank(T)$ adalah …

j. $Nulitas(T) + Rank(T)$ adalah …

k. $T$ bersifat satu-satu jika dan hanya jika …

## Hint

Write $A = [T]$ for the $m \times n$ standard matrix, so $T(x) = Ax$. Then relate each object to the corresponding object of $A$: solution space, column space, rank and nullity.

## Solution

Let $A = [T]$ be the standard matrix of $T$, of size $m \times n$, so that $T(x) = Ax$.

a. The order of $[T]$ is $m \times n$ ( $m$ rows and $n$ columns).

b. $Null(T) = \{x \in \mathbb{R}^{n} : T(x) = \mathbf{0}\} = \{x \in \mathbb{R}^{n} : Ax = \mathbf{0}\}$, the solution space of the homogeneous system $Ax = \mathbf{0}$.

c. $Kernel(T) = \{x \in \mathbb{R}^{n} : T(x) = \mathbf{0}\}$, the set of vectors mapped to the zero vector.

d. $Range(T) = \{T(x) : x \in \mathbb{R}^{n}\} = \{Ax : x \in \mathbb{R}^{n}\} = Coll(A) \subseteq \mathbb{R}^{m}$.

e. $Null(T) = Kernel(T)$: the two are the same set, one named after the matrix and the other after the transformation.

f. $Null(T)$ is a subspace of $\mathbb{R}^{n}$ (the domain).

g. $Range(T)$ is a subspace of $\mathbb{R}^{m}$ (the codomain).

h. $Nulitas(T) = \dim(Null(T)) = n - rank(A)$.

i. $Rank(T) = \dim(Range(T)) = rank(A)$.

j. $Nulitas(T) + Rank(T) = n$, the dimension of the domain (rank-nullity theorem).

k. $T$ is one-to-one if and only if $Null(T) = \{\mathbf{0}\}$ (equivalently $rank(A) = n$, the columns of $A$ are linearly independent).