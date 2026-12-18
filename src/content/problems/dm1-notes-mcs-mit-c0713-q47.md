---
id: "dm1-notes-mcs-mit-c0713-q47"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 71
question_label: "Problem 15.71"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 737 / book p. 729)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.71.

What do the following expressions equal? Give both algebraic and combinatorial proofs for your answers.

(a) $\displaystyle\sum_{i=0}^{n}\binom{n}{i}$

(b) $\displaystyle\sum_{i=0}^{n}(-1)^i\binom{n}{i}$

Hint: Consider the bit strings with an even number of ones and an odd number of ones.

## Hint

For (a) use the Binomial Theorem with $x=1$ and count subsets. For (b) use $x=-1$, or pair even-weight and odd-weight bit strings by flipping the first bit.

## Solution

(a) Algebraically, $(1+1)^n = 2^n = \sum_i \binom{n}{i}$.

Combinatorially, a length-$n$ bit string has some number $i$ of ones, and there are $\binom{n}{i}$ strings with exactly $i$ ones. All $2^n$ bit strings are counted once, so the sum is $2^n$.

(b) Algebraically, $(1-1)^n = 0 = \sum_i (-1)^i\binom{n}{i}$ for $n \ge 1$. (For $n=0$ the sum is 1.)

Combinatorially, for $n \ge 1$, pair each bit string with the string obtained by flipping its first bit. This is a bijection between even-weight and odd-weight strings (the weight changes by exactly one), so there are equally many of each and the alternating sum is 0. For $n=0$ there is a single empty string of even weight, so the sum is 1.
