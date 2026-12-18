---
id: "calc1-notes-varberg-calculus-c0268-q105"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 285 / book p. 280)"
---

## Problem

Prove that the function $f$ defined by

$$f(x) = \begin{cases} 1 & \text{if } x \text{ is rational}\\ 0 & \text{if } x \text{ is irrational}\end{cases}$$

is not integrable on $[0,1]$. Hint: Show that no matter how small the norm of the partition, $\|P\|$, the Riemann sum can be made to have value either $0$ or $1$.

## Hint

Every subinterval contains both rational and irrational numbers.

## Solution

Let $P$ be any partition of $[0,1]$. In each subinterval $\left[x_{i-1}, x_i\right]$ choose a rational sample point. Then $f(\bar{x}_i) = 1$ for every $i$ and

$$R_P = \sum_{i=1}^{n} 1\cdot\Delta x_i = 1.$$

If instead every sample point is irrational, then $f(\bar{x}_i) = 0$ and $R_P = 0$.

Both choices are allowed for every partition, however small $\|P\|$ is. So the Riemann sums do not approach a single limit as $\|P\| \to 0$, and $f$ is not integrable on $[0,1]$.
