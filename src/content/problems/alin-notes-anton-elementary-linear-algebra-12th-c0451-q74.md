---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 74
question_label: "8.1 Exercise 10"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q74.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_3$ be the linear transformation defined by $T(p(x)) = xp(x)$. Which of the following are in $\ker(T)$?

a. $x^{2}$

b. $0$

c. $1+x$

d. $-x$

## Hint

$\ker(T)$ consists of the polynomials $p$ with $xp(x) = 0$.

## Solution

If $xp(x) = 0$ then $p(x) = 0$, so $\ker(T) = \{0\}$. Checking:

- **a.** $T(x^{2}) = x^{3} \neq 0$, not in the kernel.
- **b.** $T(0) = 0$, in the kernel.
- **c.** $T(1+x) = x + x^{2} \neq 0$, not in the kernel.
- **d.** $T(-x) = -x^{2} \neq 0$, not in the kernel.

Only **b** is in $\ker(T)$.
