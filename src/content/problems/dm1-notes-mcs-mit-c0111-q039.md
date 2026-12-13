---
id: "dm1-notes-mcs-mit-c0111-q039"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 39
question_label: "4.39"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 143)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A = \{a_0, a_1, \ldots, a_{n-1}\}$ be a set of size $n$, and $B = \{b_0, b_1, \ldots, b_{m-1}\}$ a set of size $m$. Prove that $|A \times B| = mn$ by defining a simple bijection from $A \times B$ to the nonnegative integers from $0$ to $mn - 1$.

## Hint

Number the pairs row by row: first all pairs with $a_0$, then all pairs with $a_1$, and so on. The pair $(a_i, b_j)$ gets number $i m + j$.

## Solution

Define
$$h: A \times B \to \{0, 1, \ldots, mn - 1\}, \qquad h(a_i, b_j) = i m + j,$$
where $0 \le i \le n - 1$ and $0 \le j \le m - 1$.

Well defined and total: every pair has unique indices $i, j$, and $0 \le i m + j \le (n-1)m + (m-1) = mn - 1$.

Injective: if $i m + j = i' m + j'$ with $0 \le j, j' \le m-1$, then $j \equiv j' \pmod m$, so $j = j'$, and then $i = i'$.

Surjective: let $k \in \{0, \ldots, mn-1\}$ and write $k = q m + r$ with $0 \le r < m$ (division algorithm). Then $q \le n - 1$ because $k \le mn - 1$, so $k = h(a_q, b_r)$.

Hence $h$ is a bijection and $|A \times B| = mn$.

## Rubric Notes

(No rubric exists for this unit.)
