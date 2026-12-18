---
id: "dm1-notes-mcs-mit-c0713-q49"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 73
question_label: "Problem 15.73"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 738 / book p. 730)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.73.

Give a combinatorial proof for this identity:

$$\sum_{r=0}^{n}\binom{n}{r}\binom{m}{k-r} = \binom{n+m}{k}$$

## Hint

Count $k$-element subsets of a set split into a part of size $n$ and a part of size $m$, classified by how many elements come from the first part.

## Solution

Let $X$ be a set with $n$ men and $m$ women, so $|X| = n+m$. Both sides count the $k$-element subsets of $X$.

The right side is the total number of $k$-subsets of $X$.

For the left side, classify a $k$-subset by $r$, the number of men in it. For a fixed $r$ we choose $r$ of the $n$ men and $k-r$ of the $m$ women, which can be done in $\binom{n}{r}\binom{m}{k-r}$ ways (the term is 0 when $r > k$ or $k-r > m$, matching the absence of such subsets). Summing over $r$ counts every $k$-subset exactly once.
