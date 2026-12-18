---
id: "dm1-notes-mcs-mit-c0303-q026"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 26
question_label: "8.26"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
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

Let $\{1, 2, 3\}^{\omega}$ be the set of infinite sequences containing only the numbers 1, 2, and 3. For example, some sequences of this kind are:
$$\langle 1, 1, 1, 1 \ldots \rangle,$$
$$\langle 2, 2, 2, 2 \ldots \rangle,$$
$$\langle 3, 2, 1, 3 \ldots \rangle.$$
Give two proofs that $\{1, 2, 3\}^{\omega}$ is uncountable:

(a) by showing $\{1, 2, 3\}^{\omega} \mathrel{\text{surj}} S$ for some known uncountable set $S$, and

(b) by a direct diagonalization argument.

## Hint

For (a), take $S = \{0,1\}^{\omega}$ and map $1$ to $1$, and $2$ or $3$ to $0$. For (b), change the $n$th element of the $n$th listed sequence.

## Solution

(a) Let $S := \{0,1\}^{\omega}$, which is uncountable by Corollary 8.1.15. Define $\varphi: \{1,2,3\}^{\omega} \to \{0,1\}^{\omega}$ by
$$\varphi(x)_n := \begin{cases} 1 & x_n = 1, \\ 0 & x_n \in \{2, 3\}. \end{cases}$$
For any $y \in \{0,1\}^{\omega}$, the sequence $x$ with $x_n := 1$ when $y_n = 1$ and $x_n := 2$ when $y_n = 0$ satisfies $\varphi(x) = y$. So $\varphi$ is surjective, and by Corollary 8.1.16(a) the set $\{1,2,3\}^{\omega}$ is uncountable.

(b) Suppose for contradiction that $\{1,2,3\}^{\omega}$ is countable, and list its elements as $s_0, s_1, s_2, \ldots$. Define a sequence $d$ by
$$d(n) := \begin{cases} 1 & s_n(n) \ne 1, \\ 2 & s_n(n) = 1. \end{cases}$$
Then $d \in \{1,2,3\}^{\omega}$, and $d$ differs from $s_n$ at position $n$ for every $n$. So $d$ is not in the list, contradicting the assumption that the list contains every element. Hence $\{1,2,3\}^{\omega}$ is uncountable.
