---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 86
question_label: "4.6 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Prove that for every positive integer $n$, one can find $n + 1$ linearly independent vectors in $F(-\infty, \infty)$. [Hint: Look for polynomials.]

b. Use the result in part (a) to prove that $F(-\infty, \infty)$ is infinite-dimensional.

c. Prove that $C(-\infty, \infty)$, $C^m(-\infty, \infty)$, and $C^\infty(-\infty, \infty)$ are infinite-dimensional.

## Hint

The polynomials $1, x, \ldots, x^n$ have distinct degrees. A finite-dimensional space cannot contain arbitrarily large linearly independent sets.

## Solution

**a.** Take the polynomials $1, x, x^2, \ldots, x^n$. If $c_0 + c_1x + \cdots + c_nx^n$ is the zero function, then all $c_k = 0$, since a nonzero polynomial has only finitely many roots whereas this one must vanish everywhere. Hence these $n + 1$ vectors are linearly independent.

**b.** If $F(-\infty, \infty)$ were finite-dimensional, say of dimension $d$, then no set of more than $d$ vectors could be linearly independent (Theorem 4.6.2(a)). But part (a) gives $n + 1$ independent vectors for every $n$, a contradiction. Hence $F(-\infty, \infty)$ is infinite-dimensional.

**c.** The polynomials used in part (a) are infinitely differentiable, so they lie in $C^\infty(-\infty, \infty) \subseteq C^m(-\infty, \infty) \subseteq C(-\infty, \infty)$. Each of these spaces therefore contains arbitrarily large linearly independent sets and, by the same argument as in part (b), is infinite-dimensional. Equivalently, each is a superspace of the infinite-dimensional space of polynomials, and a superspace of an infinite-dimensional space is infinite-dimensional.
