---
id: "dm1-notes-mcs-mit-c0303-q013"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 13
question_label: "8.13"
points: null
language: "en"
topics:
  - "sets"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0303-q013.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 328 / book p. 320)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The rational numbers fill the space between integers, so a first thought is that there must be more of them than the integers, but it's not true. In this problem you'll show that there are the same number of positive rationals as positive integers. That is, the positive rationals are countable.

(a) Define a bijection between the set $\mathbb{Z}^{+}$ of positive integers, and the set $(\mathbb{Z}^{+} \times \mathbb{Z}^{+})$ of all pairs of positive integers:
$$
\begin{array}{lllll}
(1,1); & (1,2); & (1,3); & (1,4); & (1,5); \ldots \\
(2,1); & (2,2); & (2,3); & (2,4); & (2,5); \ldots \\
(3,1); & (3,2); & (3,3); & (3,4); & (3,5); \ldots \\
(4,1); & (4,2); & (4,3); & (4,4); & (4,5); \ldots \\
(5,1); & (5,2); & (5,3); & (5,4); & (5,5); \ldots \\
\vdots & & & &
\end{array}
$$

(b) Conclude that the set $\mathbb{Q}^{+}$ of all positive rational numbers is countable.

## Hint

Walk the table along the anti-diagonals where $i + j$ is constant. For part (b), map a pair $(m,n)$ to the fraction $m/n$.

## Solution

(a) Define $f: \mathbb{Z}^{+} \times \mathbb{Z}^{+} \to \mathbb{Z}^{+}$ by
$$
f(i,j) := \boxed{\frac{(i+j-2)(i+j-1)}{2} + i}.
$$
The pairs with $i + j - 1 = s$ form the $s$-th anti-diagonal, which has exactly $s$ pairs: $(1,s), (2,s-1), \ldots, (s,1)$. The number of pairs on earlier anti-diagonals is $1 + 2 + \cdots + (s-1) = s(s-1)/2$. On the $s$-th anti-diagonal, $f$ takes the values $s(s-1)/2 + 1$ through $s(s-1)/2 + s$ in the order $i = 1, \ldots, s$. These blocks of values partition $\mathbb{Z}^{+}$, so $f$ is a bijection. The first values are $f(1,1) = 1$, $f(1,2) = 2$, $f(2,1) = 3$, $f(1,3) = 4$.

(b) The map $g: \mathbb{Z}^{+} \times \mathbb{Z}^{+} \to \mathbb{Q}^{+}$ given by $g(m,n) := m/n$ is surjective, since every positive rational number is a quotient of positive integers. By part (a), $\mathbb{Z}^{+} \times \mathbb{Z}^{+}$ is countable. Corollary 8.1.16(b) states that if $C$ is countable and $C \mathrel{\text{surj}} A$, then $A$ is countable. Applying it to $g$ shows that $\mathbb{Q}^{+}$ is countable. Since $\mathbb{Q}^{+}$ is infinite, it is countably infinite.
