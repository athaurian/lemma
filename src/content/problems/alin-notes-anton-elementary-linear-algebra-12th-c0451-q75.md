---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 75
question_label: "8.1 Exercise 11"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q75.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_3$ be the linear transformation in Exercise 10, defined by $T(p(x)) = xp(x)$. Which of the following are in $R(T)$?

a. $x + x^{2}$

b. $1 + x$

c. $3 - x^{2}$

d. $-x$

## Hint

$R(T) = \{xp(x) : p \in P_2\} = \operatorname{span}\{x, x^{2}, x^{3}\}$, the polynomials of degree at most $3$ with zero constant term.

## Solution

$R(T)$ consists exactly of the polynomials with zero constant term and degree at most $4$ that are multiples of $x$, that is, $R(T) = \operatorname{span}\{x, x^{2}, x^{3}\}$.

- **a.** $x + x^{2} = x(1+x)$, in $R(T)$.
- **b.** $1+x$ has nonzero constant term, not in $R(T)$.
- **c.** $3-x^{2}$ has nonzero constant term, not in $R(T)$.
- **d.** $-x = x(-1)$, in $R(T)$.

So **a** and **d** are in $R(T)$.
