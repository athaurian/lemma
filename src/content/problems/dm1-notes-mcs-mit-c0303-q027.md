---
id: "dm1-notes-mcs-mit-c0303-q027"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 27
question_label: "8.27"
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

An infinite binary string $b := b_0 b_1 b_2 \ldots b_n \ldots$ is called OK when the 1's in $b$ occur only at perfect square positions. That is, $b$ is OK when
$$b_i = \begin{cases} 0 & \text{if } i \notin \{0, 1, 4, 9, \ldots, n^2, (n+1)^2 \ldots\}, \\ 0 \text{ or } 1 & \text{otherwise.} \end{cases}$$

(a) Prove that the set of OK strings is uncountable.

(b) Prove that a set with an uncountable subset must itself be uncountable.

(c) Let Sparse be the set of infinite binary strings whose fraction of 1's approaches zero. Conclude that Sparse is uncountable.

## Hint

An OK string is an arbitrary subset of the square positions, which gives a bijection with $\operatorname{pow}(\mathbb{N})$ or with $\{0,1\}^{\omega}$. For (c), count the 1's of an OK string among the first $n$ positions.

## Solution

(a) Every subset $X \subseteq \mathbb{N}$ determines an OK string, with a 1 at position $n^2$ exactly when $n \in X$ and 0 at all non-square positions. Distinct subsets give distinct strings, and every OK string arises this way. So the OK strings are in bijection with $\operatorname{pow}(\mathbb{N})$, which is uncountable by Corollary 8.1.13.

(b) Let $A \subseteq B$ with $A$ uncountable. If $B$ were countable, then every subset of $B$, including $A$, would be countable. So $B$ is uncountable.

(c) Let $b$ be an OK string. Among the first $n$ positions, the 1's can occur only at the at most $\sqrt{n} + 1$ perfect squares below $n$. So the fraction of 1's among the first $n$ positions is at most $(\sqrt{n}+1)/n$, which tends to $0$. Hence every OK string belongs to Sparse, that is, the set of OK strings is a subset of Sparse. By part (a) that subset is uncountable, and by part (b) Sparse is uncountable.
