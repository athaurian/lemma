---
id: "dm1-notes-mcs-mit-c0713-q51"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 75
question_label: "Problem 15.75"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 739 / book p. 731)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.75.

Give a combinatorial proof for this identity:

$$\sum_{i=0}^{n}\binom{k+i}{k} = \binom{k+n+1}{k+1}$$

Hint: Let $S_i$ be the set of binary sequences with exactly $n$ zeroes, $k+1$ ones, and a total of exactly $i$ occurrences of zeroes appearing before the rightmost occurrence of a one.

## Hint

Count binary sequences with $n$ zeroes and $k+1$ ones, classified by the number of zeroes before the rightmost one. For a fixed $i$ the prefix is an arrangement of $k$ ones and $i$ zeroes ending in a one.

## Solution

Let $S$ be the set of binary sequences with exactly $n$ zeroes and $k+1$ ones. There are $\binom{k+n+1}{k+1}$ of them, since the positions of the $k+1$ ones (or of the $n$ zeroes) determine the sequence.

Partition $S$ according to $i$, the number of zeroes that appear before the rightmost one. For a fixed $i$, the part of the sequence up to and including the rightmost one contains all $k+1$ ones and exactly $i$ zeroes, with a one in the last position. The remaining $k$ ones and $i$ zeroes before that last one can be arranged in $\binom{k+i}{k}$ ways (choose the positions of the $k$ ones among $k+i$ slots), and the tail after the rightmost one is forced to be $n-i$ zeroes. Hence $|S_i| = \binom{k+i}{k}$.

Every sequence has exactly one such $i$, so

$$\binom{k+n+1}{k+1} = |S| = \sum_{i=0}^{n}\binom{k+i}{k}.$$
