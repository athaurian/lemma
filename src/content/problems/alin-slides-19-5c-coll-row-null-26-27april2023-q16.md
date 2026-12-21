---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 16
question_label: "Berapa rank & nulitas maksimal"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 55-57)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide conceptual exercise from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

a. Berapa rank & nulitas maksimal dari:

- $A$ berordo $13 \times 9$
- $B$ berordo $9 \times 13$

b. $A$ berordo $m \times n$ dan $\operatorname{Rank}(A) = p$. Lengkapi:

$$\operatorname{Nulitas}(A) = \ldots$$

$$\operatorname{Rank}(A) + \operatorname{Nulitas}(A) = \ldots$$

## Hint

For an $m \times n$ matrix, rank is the number of pivot columns, so it cannot exceed $m$ or $n$. Nullity is $n$ minus rank. To get the maximal nullity, take the matrix with the fewest possible pivots.

## Solution

**a.** For any matrix the rank is at most the number of rows and at most the number of columns, $\operatorname{rank} \le \min(m, n)$, and $\operatorname{nulitas} = n - \operatorname{rank}$.

- $A$ is $13 \times 9$, so $\min(13, 9) = 9$: maximal rank $= 9$. The maximal nullity is $9$ (take $A$ the zero matrix, rank $0$).
- $B$ is $9 \times 13$, so again maximal rank $= 9$, while the maximal nullity is $13$ (zero matrix).

For comparison: if $A$ is $13 \times 9$ with rank $5$, then its nullity is $9 - 5 = 4$. If $B$ is $9 \times 13$ with nullity $2$, then its rank is $13 - 2 = 11$. A statement like $\operatorname{rank}(A) = 10$ for a $13 \times 9$ matrix is impossible, since the rank cannot exceed $9$.

**b.** With $A$ of order $m \times n$ and $\operatorname{rank}(A) = p$,

$$\operatorname{Nulitas}(A) = n - p, \qquad \operatorname{Rank}(A) + \operatorname{Nulitas}(A) = n.$$

This is the rank-nullity theorem: the $n$ columns split into $p$ pivot columns and $n - p$ free columns.

It also explains why $\dim\{0\} = 0$: the zero space contains only $\mathbf{0}$, any subset containing $\mathbf{0}$ is dependent, and the largest independent subset is $\emptyset$, whose span is $\{\mathbf{0}\}$. With $n = 0$ the relation reads $0 + 0 = 0$.
