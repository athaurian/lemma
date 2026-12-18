---
id: "dm1-notes-mcs-mit-c0713-q23"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 47
question_label: "Problem 15.47"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 723 / book p. 715)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.47.

Suppose $n+1$ numbers are selected from $\{1,2,3,\ldots,2n\}$. Using the Pigeonhole Principle, show that there must be two selected numbers whose quotient is a power of two. Clearly indicate what are the pigeons, holes, and rules for assigning a pigeon to a hole.

Hint: Factor each number into the product of an odd number and a power of 2.

## Hint

Write every number as $2^a\cdot o$ with $o$ odd. There are only $n$ possible odd parts among $\{1,\ldots,2n\}$, so two selected numbers share one.

## Solution

Write each selected number in the form $2^a\cdot o$ with $o$ odd. In $\{1,\ldots,2n\}$ there are exactly $n$ possible odd parts, namely $1, 3, 5, \ldots, 2n-1$.

- **Pigeons:** the $n+1$ selected numbers.
- **Holes:** the $n$ odd numbers $1,3,\ldots,2n-1$.
- **Rule:** assign each selected number $2^a\cdot o$ to the hole $o$.

Since $n+1 > n$, two selected numbers, say $2^{a_1}o$ and $2^{a_2}o$, land in the same hole. If $a_1 > a_2$ their quotient is $2^{a_1-a_2}$, a power of two.
