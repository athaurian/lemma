---
id: "dm1-notes-mcs-mit-c0111-q019"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 19
question_label: "4.19"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 133)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each of the following real-valued functions on the real numbers, indicate whether it is a bijection, a surjection but not a bijection, an injection but not a bijection, or neither an injection nor a surjection.

(a) $x \to x + 2$

(b) $x \to 2x$

(c) $x \to x^2$

(d) $x \to x^3$

(e) $x \to \sin x$

(f) $x \to x \sin x$

(g) $x \to e^x$

## Hint

For each function decide separately whether it is injective (no two inputs share an output) and whether it is surjective (every real is an output). Monotone functions are injective, but surjectivity needs the range to be all of $\mathbb{R}$.

## Solution

Every function here is from $\mathbb{R}$ to $\mathbb{R}$.

(a) $x \mapsto x + 2$ is a bijection. It is injective ($x_1 + 2 = x_2 + 2 \implies x_1 = x_2$) and surjective (for any $y$, take $x = y - 2$).

(b) $x \mapsto 2x$ is a bijection, with inverse $y \mapsto y/2$.

(c) $x \mapsto x^2$ is neither. It is not injective because $(-1)^2 = 1^2$ with $-1 \ne 1$, and it is not surjective because $x^2 \ge 0$ for all $x$, so $-1$ is not in the range.

(d) $x \mapsto x^3$ is a bijection. It is strictly increasing, hence injective, and for any $y$ the real cube root $\sqrt[3]{y}$ satisfies $(\sqrt[3]{y})^3 = y$, so it is surjective.

(e) $x \mapsto \sin x$ is neither. It is not injective because $\sin 0 = \sin \pi = 0$, and it is not surjective because $-1 \le \sin x \le 1$, so $2$ is not in the range.

(f) $x \mapsto x \sin x$ is a surjection but not a bijection. It is not injective because $k\pi \sin(k\pi) = 0$ for every integer $k$, so distinct inputs $0, \pi$ share the output $0$. To see that it is surjective, note that it is continuous and unbounded both above and below: on $[2k\pi, (2k+1)\pi]$ it is nonnegative and its maximum grows without bound as $k$ grows, and similarly it is nonpositive with unbounded minimum on $[(2k+1)\pi, (2k+2)\pi]$. On each such interval it runs from $0$ to the maximum and back, so by the Intermediate Value Theorem every nonnegative real is attained (on a positive hump of large enough amplitude) and every negative real likewise.

(g) $x \mapsto e^x$ is an injection but not a bijection. It is injective because $e^{x_1} = e^{x_2}$ gives $x_1 = x_2$, but not surjective because $e^x > 0$, so $0$ is not in the range.

## Rubric Notes

(No rubric exists for this unit.)
