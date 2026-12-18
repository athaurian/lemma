---
id: "dm1-notes-mcs-mit-c0713-q21"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 45
question_label: "Problem 15.45"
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

Problem 15.45.

Let

$$k_1, k_2, \ldots, k_{101}$$

be a sequence of 101 integers. A sequence

$$k_{m+1}, k_{m+2}, \ldots, k_n$$

where $0 \le m < n \le 101$ is called a subsequence. Prove that there is a subsequence whose elements sum to a number divisible by 100.

## Hint

Consider the 102 prefix sums $S_0 = 0, S_1 = k_1, \ldots, S_{101} = k_1+\cdots+k_{101}$ and their remainders modulo 100.

## Solution

Let $S_0 = 0$ and $S_j = k_1 + \cdots + k_j$ for $j = 1, \ldots, 101$. These are 102 integers. Their remainders modulo 100 lie in $\{0, 1, \ldots, 99\}$, a set of 100 values, so by the pigeonhole principle two of them, say $S_m$ and $S_n$ with $0 \le m < n \le 101$, have the same remainder.

Then $S_n - S_m = k_{m+1} + \cdots + k_n$ is divisible by 100, so the subsequence $k_{m+1}, \ldots, k_n$ has the required property.
