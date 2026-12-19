---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q076"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

29. Show that every positive integer can be represented uniquely as the sum of distinct powers of 2. [Hint: Consider binary expansions of integers.]

## Hint

Existence is the binary expansion. For uniqueness, compare two representations and look at the largest power where they differ.

## Solution

Existence: the binary expansion $n = \sum_i b_i 2^i$ expresses $n$ as a sum of the distinct powers $2^i$ with $b_i = 1$.

Uniqueness: suppose $n = \sum_{i \in S} 2^i = \sum_{j \in T} 2^j$ for two finite sets $S, T$ of nonnegative integers. If $S \neq T$, let $k$ be the largest element of their symmetric difference, say $k \in S$ and $k \notin T$. All terms with index above $k$ cancel, leaving
$$\sum_{i \in S,\ i \le k} 2^i = \sum_{j \in T,\ j \le k} 2^j.$$
The left side is at least $2^k$, while the right side is at most $\sum_{j=0}^{k-1} 2^j = 2^k - 1$, a contradiction. Hence $S = T$.
