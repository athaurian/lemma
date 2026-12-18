---
id: "dm1-notes-mcs-mit-c0303-q020"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 20
question_label: "8.20"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 332-333 / book pp. 324-325)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

You don't really have to go down the diagonal in a "diagonal" argument.

Let's review the historic application of a diagonal argument to one-way infinite sequences
$$
\langle e_0, e_1, e_2, \ldots, e_k, \ldots \rangle.
$$
The angle brackets appear above as a reminder that the sequence is not a set: its elements appear in order, and the same element may appear multiple times.[^11]

The general setup for a diagonal argument is that we have some sequence $S$ whose elements are themselves one-way infinite sequences. We picture the sequence $S = \langle s_0, s_1, s_2, \ldots \rangle$ running vertically downward, and each sequence $s_k \in S$ running horizontally to the right:
$$
s_k = \langle s_{k,0}, s_{k,1}, s_{k,2}, \ldots \rangle.
$$
So we have a 2-D matrix that is infinite down and to the right:
$$
\begin{array}{c|cccccc}
 & 0 & 1 & 2 & \cdots & k & \cdots \\ \hline
s_0 & s_{0,0} & s_{0,1} & s_{0,2} & \cdots & s_{0,k} & \cdots \\
s_1 & s_{1,0} & s_{1,1} & s_{1,2} & \cdots & s_{1,k} & \cdots \\
s_2 & s_{2,0} & s_{2,1} & s_{2,2} & \cdots & s_{2,k} & \cdots \\
\vdots & \vdots & \vdots & \vdots & & \vdots & \\
s_k & & & & & s_{k,k} & \cdots
\end{array}
$$

The diagonal argument explains how to find a "new" sequence, that is, a sequence that is not in $S$. Namely, create the new sequence by going down the diagonal of the matrix and, for each element encountered, add a differing element to the sequence being created. In other words, the diagonal sequence is
$$
D_S := \langle \overline{s_{0,0}}, \overline{s_{1,1}}, \overline{s_{2,2}}, \ldots, \overline{s_{k,k}}, \ldots \rangle
$$
where $\overline{x}$ indicates some element that is not equal to $x$. Now $D_S$ is a sequence that is not in $S$ because it differs from every sequence in $S$, namely, it differs from the $k$th sequence in $S$ at position $k$.

For definiteness, let's say
$$
\overline{x} := \begin{cases} 1 & \text{if } x \ne 1, \\ 2 & \text{otherwise.} \end{cases}
$$

With this contrivance, we have gotten the diagonal sequence $D_S$ to be a sequence of 1's and 2's that is not in $S$.

But as we said at the beginning, you don't have to go down the diagonal. You could, for example, follow a line with a slope of $1/4$ to get a new sequence
$$
T_S := \langle \overline{s_{0,0}}, t_1, t_2, t_3, \overline{s_{1,4}}, t_5, t_6, t_7, \overline{s_{2,8}}, \ldots, t_{4k-1}, \overline{s_{k,4k}}, t_{4k+1}, \ldots \rangle
$$
where the $t_i$'s can be anything at all. Any such $T_S$ will be a new sequence because it will differ from every row of the matrix, but this time it differs from the $k$th row at position $4k$.

(a) By letting all the $t_i$'s be 2's, we get a new sequence $T_S$ of 1's and 2's whose elements (in the limit) are at least three-quarters equal to 2. Explain how to find an uncountable number of such sequences of 1's and 2's.

Hint: Use slope $1/8$ and fill six out of eight places with 2's. The abbreviation
$$
2^{(n)} := \underbrace{2, 2, \ldots, 2}_{\text{length } n}
$$
for a length-$n$ sequence of 2's may be helpful, in particular $2^{(6)}$.

(b) Let's say a sequence has a negligible fraction of non-2 elements if, in the limit, it has a fraction of at most $\epsilon$ non-2 elements for every $\epsilon > 0$.[^12] Describe how to define a sequence not in $S$ that has a negligible fraction of non-2 elements.

(c) Describe how to find a sequence that differs infinitely many times from every sequence in $S$.

Hint: Divide $\mathbb{N}$ into an infinite number of non-overlapping infinite pieces.

[^11]: The right angle-bracket is not really visible, since the sequence does not have a right end. If such one-way infinite sequences seem worrisome, you can replace them with total functions on $\mathbb{N}$. So the sequence above simply becomes the function $e$ on $\mathbb{N}$ where $e(n) := e_n$.

[^12]: In other words, this means
    $$
\lim_{n \to \infty} (\text{number of non-2s among the first } n \text{ elements})/n = 0.
$$

$$
## Hint

For (a), hit row $k$ at position $8k$ and use position $8k+1$ to carry one bit of an arbitrary binary sequence. For (b), put the hits at the square positions. For (c), give each row its own infinite block of positions.

## Solution

(a) Fix an infinite binary sequence $b = b_0 b_1 b_2 \cdots$. Define a sequence $T_b$ of 1's and 2's as follows, for every $k \in \mathbb{N}$:

- $T_b(8k) := 1$ if $s_k(8k) = 2$, and $T_b(8k) := 2$ otherwise,
- $T_b(8k+1) := 1$ if $b_k = 1$, and $T_b(8k+1) := 2$ otherwise,
- $T_b(n) := 2$ for every other position $n$.

For every $k$, the value $T_b(8k)$ differs from $s_k(8k)$, so $T_b \ne s_k$ and $T_b \notin S$.

The map $b \mapsto T_b$ is injective. The only positions that can hold a 1 by the second rule are the positions $8k+1$, and no other rule writes those positions, so $b_k = 1$ exactly when $T_b(8k+1) = 1$. Since there are uncountably many binary sequences $b$, this gives uncountably many distinct sequences $T_b$.

Finally, in each block of eight consecutive positions $8k, \ldots, 8k+7$, at most two positions (namely $8k$ and $8k+1$) are non-2. So in the limit at least $6/8 = 3/4$ of the elements are 2, matching the hint.

(b) Define $T$ by

- $T(k^2) := 1$ if $s_k(k^2) = 2$, and $T(k^2) := 2$ otherwise,
- $T(n) := 2$ for every other position $n$.

For every $k$, $T(k^2) \ne s_k(k^2)$, so $T \notin S$.

Among the first $n$ positions there are at most $\sqrt{n} + 1$ perfect squares, so at most $\sqrt{n} + 1$ positions where $T$ is not 2. The fraction of non-2s among the first $n$ elements is at most $(\sqrt{n}+1)/n$, which tends to $0$. So $T$ has a negligible fraction of non-2 elements.

(c) Divide $\mathbb{N}$ into the infinite pieces $P_k := [2^k - 1, 2^{k+1} - 2]$ for $k \in \mathbb{N}$. Each $P_k$ is infinite, and the pieces are disjoint and cover $\mathbb{N}$.

Define $T$ on $P_k$ by $T(n) := 1$ if $s_k(n) = 2$, and $T(n) := 2$ otherwise. This defines $T$ at every position exactly once. For each fixed $k$, $T$ differs from $s_k$ at every position of $P_k$, which is an infinite set of positions. So $T$ differs infinitely many times from every sequence in $S$.
