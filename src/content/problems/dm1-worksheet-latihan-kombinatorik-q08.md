---
id: "dm1-worksheet-latihan-kombinatorik-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q08.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berapa banyaknya fungsi injektif berbeda yang dapat dibuat dari himpunan A ke himpunan B dimana $|A| = m$ dan $|B| = n$ dan diketahui $m \le n$

## Hint

An injective function sends distinct elements to distinct images, so choose an ordered list of $m$ distinct elements of $B$.

## Solution

Write $A = \{a_1, \ldots, a_m\}$ and $B = \{b_1, \ldots, b_n\}$. An injective function $f$ from $A$ to $B$ assigns to each $a_i$ a value $f(a_i) \in B$ such that all $m$ values are distinct.

Choose these values in the order $f(a_1), f(a_2), \ldots, f(a_m)$. For $f(a_1)$ there are $n$ choices. Once $k-1$ values are chosen, the next value must avoid those $k-1$ used values, so there are $n - (k-1)$ choices. Multiplying,

$$n(n-1)(n-2)\cdots(n-m+1) = \frac{n!}{(n-m)!} = \boxed{P(n,m)}.$$

Because $m \le n$, every factor is positive and no case with an empty choice arises. For example, with $m = 3$ and $n = 5$ there are $5 \cdot 4 \cdot 3 = 60$ injective functions.
