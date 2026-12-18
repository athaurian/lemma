---
id: "dm1-slides-kardinalitas-himpunan-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Kardinalitas Himpunan"
paper_slug: "dm1-slides-kardinalitas-himpunan"
question_number: 2
question_label: "Uncountable Sets"
points: null
language: "id"
topics:
  - "functions-and-sequences"
  - "proof-methods"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/slides/kardinalitas_himpunan.pdf (pp. 8-10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example spanning slides 8 to 10. The deck prints no academic year, term, or point weights."
  - "The deck contains its own worked proof. Page 10 prints d11 in every diagonal comparison line (it should read d22, d33, d44), and page 8 prints d12 as the fourth digit of r2. The solution uses the intended indices, which the displayed digits make unambiguous."
---

## Problem

Tunjukkan bahwa himpunan bilangan riil $\mathbb{R}$ adalah uncountable!

## Hint

Assume the reals between 0 and 1 could be listed, then use the $n$-th decimal digit of the $n$-th listed number to build a new real that differs from every entry.

## Solution

**Proof by contradiction.** Assume that $\mathbb{R}$ is countable. Every subset of a countable set is countable, which makes the reals between 0 and 1 countable as well. List them as a sequence $r_1, r_2, r_3, r_4, \ldots$ and write their decimal expansions as

$$
\begin{aligned}
r_1 &= 0.d_{11}d_{12}d_{13}d_{14}\ldots\\
r_2 &= 0.d_{21}d_{22}d_{23}d_{24}\ldots\\
r_3 &= 0.d_{31}d_{32}d_{33}d_{34}\ldots\\
r_4 &= 0.d_{41}d_{42}d_{43}d_{44}\ldots\\
&\vdots
\end{aligned}
$$

with $d_{ij} \in \{0, 1, 2, \ldots, 9\}$.

Build a new real $r = 0.d_1 d_2 d_3 d_4 \ldots$ with the rule

$$
d_i = \begin{cases} 1, & \text{if } d_{ii} \neq 1,\\ 0, & \text{if } d_{ii} = 1. \end{cases}
$$

For the example on the slides,

$$
\begin{aligned}
r_1 &= 0.20148\ldots\\
r_2 &= 0.16847\ldots\\
r_3 &= 0.03153\ldots\\
r_4 &= 0.00039\ldots
\end{aligned}
$$

the diagonal digits are $d_{11} = 2$, $d_{22} = 6$, $d_{33} = 1$, $d_{44} = 3$, so

$$
d_1 = 1, \quad d_2 = 1, \quad d_3 = 0, \quad d_4 = 1, \qquad r = 0.1101\ldots
$$

The number $r$ lies between 0 and 1. For every $n$, the $n$-th digit of $r$ differs from the $n$-th digit of $r_n$, which gives $r \neq r_n$ for every $n$. The list was supposed to contain every real between 0 and 1, a contradiction.

The assumption that the reals between 0 and 1 can be listed is false, so the interval $(0,1)$ is uncountable. Since $(0,1) \subseteq \mathbb{R}$ and any set that contains an uncountable subset is uncountable, $\mathbb{R}$ is uncountable.

**Remark on decimal expansions.** With digits 0 and 1, a number can have two expansions, for example $0.1000\ldots = 0.0999\ldots$. Using $d_i = 2$ when $d_{ii} = 1$ and $d_i = 1$ otherwise places $r$ strictly inside $(0,1)$ with a unique expansion, and the diagonal argument is unchanged.
