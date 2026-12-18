---
id: "dm1-notes-mcs-mit-c0303-q032"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 32
question_label: "8.32"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0303-q032.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 337 / book p. 329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the set $(\mathbb{Z}^{+})^{*}$ of all finite sequences of positive integers is countable.

Hint: If $s \in (\mathbb{Z}^{+})^{*}$, let $\operatorname{sum}(s)$ be the sum of the successive integers in $s$.

## Hint

Only finitely many sequences have a given sum $n$, since every entry of such a sequence is at most $n$.

## Solution

For a finite sequence $s = (x_1, \ldots, x_k)$ of positive integers, define
$$\operatorname{sum}(s) := x_1 + \cdots + x_k, \qquad \operatorname{sum}(\varepsilon) := 0.$$
Let $S_n := \{s \in (\mathbb{Z}^{+})^{*} : \operatorname{sum}(s) = n\}$.

Each $S_n$ is finite. A sequence in $S_n$ has length at most $n$ and every entry at most $n$, so it is a tuple over $\{1, \ldots, n\}$. There are at most $1 + n + n^2 + \cdots + n^n$ such tuples.

Every finite sequence has a finite sum, so
$$(\mathbb{Z}^{+})^{*} = \bigcup_{n \in \mathbb{N}} S_n.$$
A countable union of finite sets is countable (Problem 8.24), so $(\mathbb{Z}^{+})^{*}$ is countable.
