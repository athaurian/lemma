---
id: "dm1-notes-mcs-mit-c0303-q029"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 29
question_label: "8.29"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 336-337 / book pp. 328-329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A function $f: \mathbb{N} \to \mathbb{N}$ is defined to rapidly increasing if
$$f(n+1) \ge 2^{f(n)}$$
for all $n \in \mathbb{N}$. Let Rapid be the set of rapidly increasing functions.

Use a diagonalization argument to prove that Rapid is uncountable.

## Hint

At stage $n$, force the value $f(n)$ to be larger than $r_n(n)$ while keeping the rapid growth condition.

## Solution

Suppose for contradiction that Rapid is countable, and list its elements as $r_0, r_1, r_2, \ldots$.

Define $f: \mathbb{N} \to \mathbb{N}$ recursively by
$$f(0) := 1, \qquad f(n+1) := \max\left(2^{f(n)}, r_n(n) + 1\right).$$

The function $f$ is a total function $\mathbb{N} \to \mathbb{N}$ by induction, and $f(n+1) \ge 2^{f(n)}$ for every $n$, so $f$ is rapidly increasing, that is, $f \in$ Rapid.

For every $n$, $f(n+1) \ge r_n(n) + 1 > r_n(n)$. So $f$ differs from $r_n$ at position $n+1$ for every $n$. Hence $f \ne r_n$ for every $n$, contradicting the assumption that the list contains all rapidly increasing functions.

Therefore Rapid is uncountable.
