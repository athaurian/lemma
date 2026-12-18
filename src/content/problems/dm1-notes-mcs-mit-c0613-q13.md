---
id: "dm1-notes-mcs-mit-c0613-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 13
question_label: "14.13"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 650)"
has_diagram: false
---

## Problem

There is a number $a$ such that $\sum_{i=1}^{\infty} i^p$ converges iff $p < a$. What is the value of $a$? Prove it.

Hint: Find a value for $a$ you think that works, then apply the integral bound.

## Hint

For negative $p$ the terms $i^p$ decrease, and $\int_1^n x^p\,dx$ has a finite limit exactly when $p < -1$. For $p \ge -1$ compare with the harmonic series.

## Solution

The answer is $a = \boxed{-1}$.

Convergence for $p < -1$: $f(x)=x^p$ is decreasing on $[1,\infty)$. For every $n$, the integral bound for a decreasing function gives

$$\sum_{i=1}^{n} i^p \le 1 + \int_1^n x^p\,dx = 1 + \frac{n^{p+1}-1}{p+1} \le 1 + \frac{1}{-p-1},$$

because $p+1<0$ makes $n^{p+1}-1 \le 0$ and $(p+1) = -(-p-1)$. The partial sums increase and are bounded above, so the series converges.

Divergence for $p \ge -1$: for every $i \ge 1$ and $p \ge -1$ we have $i^p \ge i^{-1}$. Since the harmonic series $\sum 1/i$ diverges, so does $\sum i^p$ by comparison. (For $p \ge 0$ the terms do not even go to zero.)

Both directions together identify $a=-1$ as the sharp threshold.
