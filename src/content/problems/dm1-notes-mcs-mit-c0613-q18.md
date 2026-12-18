---
id: "dm1-notes-mcs-mit-c0613-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 18
question_label: "14.18"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q18.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 652-653)"
has_diagram: false
---

## Problem

Find the least nonnegative integer $n$ such that $f(x)$ is $O(x^n)$ when $f$ is defined by each of the expressions below.

(a) $2x^3 + (\log x)x^2$

(b) $2x^2 + (\log x)x^3$

(c) $(1.1)^x$

(d) $(0.1)^x$

(e) $(x^4 + x^2 + 1)/(x^3 + 1)$

(f) $(x^4 + 5\log x)/(x^4 + 1)$

(g) $2^{3\log_2 x^2}$

## Hint

Find the dominant growth of each expression as $x \to \infty$. Polynomials are governed by their highest power, log factors are $O(x^{\epsilon})$ for every $\epsilon>0$, and an exponential $c^x$ with $c>1$ beats every power while $c<1$ is bounded.

## Solution

(a) $2x^3+(\log x)x^2 = O(x^3)$ and not $O(x^2)$, so $n=\boxed{3}$.

(b) $(\log x)x^3$ grows faster than $x^3$ but is $O(x^4)$, so $n=\boxed{4}$.

(c) $(1.1)^x$ is not $O(x^n)$ for any $n$, since $(1.1)^x/x^n \to \infty$. No such $n$ exists.

(d) $(0.1)^x \le 1$ for $x \ge 0$, so $n=\boxed{0}$.

(e) $\dfrac{x^4+x^2+1}{x^3+1} \sim x$, so $n=\boxed{1}$.

(f) $\dfrac{x^4+5\log x}{x^4+1} \to 1$, so $n=\boxed{0}$.

(g) $2^{3\log_2 x^2} = \left(x^2\right)^{3} = x^6$ because $2^{\log_2 y}=y$, so $n=\boxed{6}$.
