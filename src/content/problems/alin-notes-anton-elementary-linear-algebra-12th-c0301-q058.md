---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q058"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 58
question_label: "Chapter 4 Supplementary Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, show that the stated set of polynomials is a subspace of $P_n$ and find a basis for it.

a. All polynomials in $P_n$ such that $p(-x) = p(x)$.

b. All polynomials in $P_n$ such that $p(0) = p(1)$.

## Hint

For (a) compare coefficients of $x^k$. For (b) write $p = a_0 + a_1x + \cdots + a_nx^n$ and translate the condition into one equation on the coefficients.

## Solution

**a.** If $p(-x) = p(x)$ and $q(-x) = q(x)$, then $(p + q)(-x) = (p + q)(x)$ and $(kp)(-x) = kp(x)$, and the zero polynomial satisfies the condition. So the set is a subspace.

Comparing coefficients in $\sum a_k(-x)^k = \sum a_kx^k$ gives $a_k = (-1)^ka_k$, so $a_k = 0$ for odd $k$. Hence the set consists of the polynomials in the span of the even powers, and
$$\{1, x^2, x^4, \ldots, x^{2\lfloor n/2 \rfloor}\}$$
is a basis.

**b.** If $p(0) = p(1)$ and $q(0) = q(1)$, then $(p + q)(0) = (p + q)(1)$ and $(kp)(0) = kp(1)$, and the zero polynomial satisfies the condition, so the set is a subspace.

Write $p = a_0 + a_1x + \cdots + a_nx^n$. The condition is $a_0 = a_0 + a_1 + \cdots + a_n$, that is, $a_1 + \cdots + a_n = 0$. Thus $a_0$ is free and $(a_1, \ldots, a_n)$ lies in a hyperplane of dimension $n - 1$, so the subspace has dimension $n$. A basis is
$$\{1,\ x - x^2,\ x^2 - x^3,\ \ldots,\ x^{n-1} - x^n\},$$
since each $x^k - x^{k+1}$ has equal values at $0$ and $1$, and the set is linearly independent.
