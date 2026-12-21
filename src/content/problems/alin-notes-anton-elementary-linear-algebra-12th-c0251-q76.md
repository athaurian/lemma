---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 76
question_label: "4.6 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q76.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Show that the set $W$ of all polynomials in $P_2$ such that $p(1) = 0$ is a subspace of $P_2$.

b. Make a conjecture about the dimension of $W$.

c. Confirm your conjecture by finding a basis for $W$.

## Hint

The condition $p(1) = 0$ is one linear equation on the three coefficients, so one basis vector is lost.

## Solution

**a.** The zero polynomial satisfies $0(1) = 0$. If $p(1) = q(1) = 0$ and $k$ is a scalar, then $(p + q)(1) = p(1) + q(1) = 0$ and $(kp)(1) = k\,p(1) = 0$. Hence $W$ is closed under addition and scalar multiplication, so it is a subspace of $P_2$.

**b.** Since $W$ is described by one independent condition in the three-dimensional space $P_2$, I conjecture $\dim W = 2$.

**c.** Write $p = a_0 + a_1x + a_2x^2$. Then $p(1) = a_0 + a_1 + a_2 = 0$, so $a_0 = -a_1 - a_2$ and
$$p = a_1(x - 1) + a_2(x^2 - 1).$$
Thus $\{x - 1, x^2 - 1\}$ spans $W$, and it is linearly independent because a combination $a_1(x-1) + a_2(x^2-1)$ that is zero has $a_2 = 0$ (from the $x^2$ coefficient) and then $a_1 = 0$. It is a basis, confirming $\dim W = 2$.
