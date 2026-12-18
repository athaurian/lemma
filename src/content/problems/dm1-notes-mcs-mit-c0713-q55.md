---
id: "dm1-notes-mcs-mit-c0713-q55"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 79
question_label: "Problem 15.79"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 741 / book p. 733)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.79.

Give a combinatorial proof of

$$1\cdot 2 + 2\cdot 3 + 3\cdot 4 + \cdots + (n-1)\cdot n = 2\binom{n+1}{3}$$

Hint: Classify sets of three numbers from the integer interval $[0..n]$ by their maximum element.

## Hint

Write $(k-1)k = 2\binom{k}{2}$ and use the hint: 3-element subsets of $[0..n]$ classified by maximum element $m$ number $\binom{m}{2}$ for each $m$.

## Solution

Count pairs $(m, (a,b))$ where $2 \le m \le n$, and $a \neq b$ are two distinct elements of $\{0,1,\ldots,m-1\}$ in a given order.

For a fixed $m$ there are $m(m-1)$ such ordered pairs, so the total is

$$\sum_{m=2}^{n} m(m-1) = 1\cdot 2 + 2\cdot 3 + \cdots + (n-1)n.$$

On the other hand, the number of unordered pairs $\{a,b\} \subseteq \{0,\ldots,m-1\}$ is $\binom{m}{2}$, and each contributes 2 ordered pairs. Classifying 3-element subsets of $\{0,\ldots,n\}$ by their maximum element $m$ (with $\binom{m}{2}$ choices for the other two elements) gives

$$\binom{n+1}{3} = \sum_{m=2}^{n}\binom{m}{2}.$$

Therefore the total is

$$2\sum_{m=2}^{n}\binom{m}{2} = 2\binom{n+1}{3}.$$

So $1\cdot 2 + 2\cdot 3 + \cdots + (n-1)n = 2\binom{n+1}{3}$.
