---
id: "dm1-notes-mcs-mit-c0613-q17"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 17
question_label: "14.17"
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
  - "md_01/refs/mcs_mit.pdf (p. 652)"
has_diagram: false
---

## Problem

Show that

$$\sum_{i=1}^{\infty} i^p$$

converges to a finite value iff $p < -1$.

## Hint

Use the integral test with $f(x)=x^p$. For $p<-1$ the integral $\int_1^n x^p dx$ stays bounded, and for $p \ge -1$ compare with the harmonic series or note that the terms do not shrink.

## Solution

Convergence for $p < -1$. The function $f(x)=x^p$ is positive and decreasing on $[1,\infty)$. For every $n$,

$$\sum_{i=1}^{n} i^p \le 1 + \int_1^n x^p\,dx = 1 + \frac{n^{p+1}-1}{p+1}.$$

Since $p+1<0$, we have $n^{p+1} \le 1$ and $(p+1)<0$, so $\frac{n^{p+1}-1}{p+1} \le \frac{1}{-p-1}$. The partial sums are increasing and bounded above by $1 + \frac{1}{-p-1}$, so the series converges.

Divergence for $p \ge -1$. For every $i \ge 1$, $i^p \ge i^{-1}$ because $p \ge -1$ and $i \ge 1$. The harmonic series $\sum 1/i$ diverges, so $\sum i^p$ diverges by comparison. (For $p \ge 0$ the terms do not even converge to zero.)

Since every real $p$ falls into one of the two cases, the series converges iff $\boxed{p < -1}$.
