---
id: "dm1-notes-mcs-mit-c0303-q033"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 33
question_label: "8.33"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 337 / book p. 329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbb{N}^{\omega}$ be the set of infinite sequences of nonnegative integers. For example, some sequences of this kind are:
$$(0, 1, 2, 3, 4, \ldots),$$
$$(2, 3, 5, 7, 11, \ldots),$$
$$(3, 1, 4, 5, 9, \ldots).$$
Prove that this set of sequences is uncountable.

## Hint

Assume a list of all sequences and build one that differs from the $n$th entry at position $n$.

## Solution

Suppose for contradiction that $\mathbb{N}^{\omega}$ is countable, and list its elements as
$$t_0, t_1, t_2, \ldots$$

Define a sequence $d \in \mathbb{N}^{\omega}$ by
$$d(n) := \begin{cases} 1 & t_n(n) = 0, \\ 0 & t_n(n) \ne 0. \end{cases}$$
Each $d(n)$ is a nonnegative integer, so $d \in \mathbb{N}^{\omega}$. For every $n$, the value $d(n)$ differs from $t_n(n)$, so $d \ne t_n$.

Thus $d$ is a sequence in $\mathbb{N}^{\omega}$ that is not in the list, contradicting the assumption that the list contains every element. Therefore $\mathbb{N}^{\omega}$ is uncountable.
