---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 95
question_label: "8.1 Exercise 31"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $V$ be the vector space of real-valued functions with continuous derivatives of all orders on the interval $(-\infty,\infty)$, and let $W = F(-\infty,\infty)$ be the vector space of real-valued functions defined on $(-\infty,\infty)$.

a. Find a linear transformation $T : V \to W$ whose kernel is $P_3$.

b. Find a linear transformation $T : V \to W$ whose kernel is $P_n$.

## Hint

Differentiation kills exactly the polynomials of degree below the order of the derivative.

## Solution

**a.** Take $T(f) = f^{(4)}(x)$, the fourth derivative. It is linear, and $f^{(4)} = 0$ exactly when $f$ is a polynomial of degree at most $3$, so $\ker(T) = P_3$.

**b.** Take $T(f) = f^{(n+1)}(x)$. Then $\ker(T) = P_n$, the functions whose $(n+1)$-st derivative vanishes, that is, the polynomials of degree at most $n$.
