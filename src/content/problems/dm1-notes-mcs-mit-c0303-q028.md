---
id: "dm1-notes-mcs-mit-c0303-q028"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 28
question_label: "8.28"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 336 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A subset of the nonnegative integers $\mathbb{N}$ is called lonely when it doesn't contain any pair of consecutive integers. For example, the set $\{1, 5, 25, 125, \ldots\}$ of powers of 5 is lonely, but the set of primes $\{2, 3, 5, 7, 11, \ldots\}$ is not lonely because it contains both 2 and 3.

Let $L$ be the set of lonely subsets of $\mathbb{N}$. Show that $L$ is uncountable.

## Hint

Spread every subset of $\mathbb{N}$ out by doubling its elements. Consecutive integers can no longer both appear.

## Solution

Define $\Phi: \operatorname{pow}(\mathbb{N}) \to L$ by
$$\Phi(X) := \{2x : x \in X\}.$$
The set $\Phi(X)$ is lonely. Two elements of $\Phi(X)$ are both even, so they cannot be consecutive integers.

The map $\Phi$ is injective. If $\Phi(X) = \Phi(Y)$, then every $x \in X$ satisfies $2x \in \Phi(Y)$, hence $2x = 2y$ for some $y \in Y$ and $x = y \in Y$. Symmetrically $Y \subseteq X$, so $X = Y$.

So $\operatorname{pow}(\mathbb{N}) \mathrel{\text{inj}} L$. By Lemma 8.1.3.1, $L \mathrel{\text{surj}} \operatorname{pow}(\mathbb{N})$. Corollary 8.1.16(a) states that if $U$ is uncountable and $A \mathrel{\text{surj}} U$, then $A$ is uncountable. Since $\operatorname{pow}(\mathbb{N})$ is uncountable (Corollary 8.1.13), $L$ is uncountable.
