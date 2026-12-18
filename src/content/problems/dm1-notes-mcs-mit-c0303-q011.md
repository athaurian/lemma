---
id: "dm1-notes-mcs-mit-c0303-q011"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 11
question_label: "8.11"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 328 / book p. 320)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the set $\mathbb{N}^{*}$ of finite sequences of nonnegative integers is countable.

## Hint

Encode a sequence by a product of prime powers, using unique factorization.

## Solution

Let $p_0, p_1, p_2, \ldots$ be the primes $2, 3, 5, \ldots$. For a finite sequence $(a_0, a_1, \ldots, a_{k-1})$ of nonnegative integers define
$$e(a_0, \ldots, a_{k-1}) := p_0^{a_0 + 1} p_1^{a_1 + 1} \cdots p_{k-1}^{a_{k-1} + 1}.$$
The exponents are positive, so unique factorization recovers $k$ (the number of primes involved) and each exponent $a_i + 1$, hence each $a_i$. So $e$ is injective, and $\mathbb{N}^{*} \mathrel{\text{inj}} \mathbb{N}$.

By Lemma 8.1.3.1, $\mathbb{N} \mathrel{\text{surj}} \mathbb{N}^{*}$, and Lemma 8.1.9 makes $\mathbb{N}^{*}$ countable. The empty sequence maps to $1$.
