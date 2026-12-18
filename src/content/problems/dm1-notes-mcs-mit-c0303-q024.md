---
id: "dm1-notes-mcs-mit-c0303-q024"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 24
question_label: "8.24"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 335 / book p. 327)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $A_0, A_1, \ldots, A_n, \ldots$ is an infinite sequence of countable sets, then so is
$$\bigcup_{n=0}^{\infty} A_n.$$

## Hint

Surject $\mathbb{N} \times \mathbb{N}$ onto the union by using a surjection from $\mathbb{N}$ onto each $A_n$.

## Solution

Each $A_n$ is countable. If $A_n$ is nonempty, Lemma 8.1.9 gives a surjection $f_n: \mathbb{N} \to A_n$. If $A_n$ is empty, define $f_n$ to be any constant function.

Define $F: \mathbb{N} \times \mathbb{N} \to \bigcup_n A_n$ by
$$F(m, n) := f_n(m).$$
For every $x$ in the union, $x \in A_n$ for some $n$, and $x = f_n(m)$ for some $m$, so $x = F(m, n)$. The function $F$ is surjective.

The set $\mathbb{N} \times \mathbb{N}$ is countable (Problem 8.25). Corollary 8.1.16(b) states that if $C$ is countable and $C \mathrel{\text{surj}} X$, then $X$ is countable. Applying it to $F$ shows that $\bigcup_n A_n$ is countable.
