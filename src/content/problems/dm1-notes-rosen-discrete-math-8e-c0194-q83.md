---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q83"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 83
question_label: "2.5 #35"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that there is no one-to-one correspondence from the set of positive integers to the power set of the set of positive integers. [Hint: Assume that there is such a one-to-one correspondence. Represent a subset of the set of positive integers as an infinite bit string with $i$th bit 1 if $i$ belongs to the subset and 0 otherwise. Suppose that you can list these infinite strings in a sequence indexed by the positive integers. Construct a new bit string with its $i$th bit equal to the complement of the $i$th bit of the $i$th string in the list. Show that this new bit string cannot appear in the list.]

## Hint

Diagonalize: flip the $i$th bit of the $i$th listed string. The result differs from every listed string in at least one position.

## Solution

Suppose, for contradiction, that $f: \mathbb{Z}^+ \to \mathcal{P}(\mathbb{Z}^+)$ is a one-to-one correspondence.

Represent each subset $f(i)$ by its characteristic bit string $s_i = b_{i1}b_{i2}\dots$, where $b_{ij} = 1$ if $j \in f(i)$ and $b_{ij} = 0$ otherwise. Since $f$ is onto, every subset appears among the $s_i$.

Define a new bit string $t = t_1t_2\dots$ by $t_i = 1 - b_{ii}$ (the complement of the $i$th bit of the $i$th string), and let $S = \{i : t_i = 1\}$.

For every $n$, the string $t$ differs from $s_n$ in position $n$: $t_n = 1 - b_{nn} \ne b_{nn}$. Hence $t \ne s_n$ for all $n$, so $S \ne f(n)$ for all $n$. This contradicts the assumption that $f$ is onto.

Therefore no one-to-one correspondence from $\mathbb{Z}^+$ to $\mathcal{P}(\mathbb{Z}^+)$ exists.
