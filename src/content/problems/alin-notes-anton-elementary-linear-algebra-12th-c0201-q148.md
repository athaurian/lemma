---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 148
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $\mathbb{R}^\infty$.

(a) All sequences $\mathbf{v}$ in $\mathbb{R}^\infty$ of the form $\mathbf{v} = (v, 2v, 4v, 8v, 16v, \ldots)$.

(b) All sequences in $\mathbb{R}^\infty$ whose components are $0$ from some point on.

## Hint

For (a) note the $n$th entry is $2^{n-1}v$. For (b) check that the "eventually zero" property survives sums and scalar multiples.

## Solution

(a) Subspace: the zero sequence corresponds to $v = 0$, and the sum and scalar multiple of sequences with parameter $v$ and $v'$ have parameter $v + v'$ and $kv$ respectively.

(b) Subspace: the zero sequence is eventually zero, and if $\mathbf{v}$ is zero from index $N$ on and $\mathbf{w}$ from index $M$ on, then $\mathbf{v} + \mathbf{w}$ and $k\mathbf{v}$ are zero from $\max(N, M)$ on.

## Rubric Notes

No official answer is printed for even-numbered exercises.
