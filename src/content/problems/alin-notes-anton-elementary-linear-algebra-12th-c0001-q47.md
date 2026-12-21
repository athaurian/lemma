---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q47.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} 2x + 2y + 4z &= 0 \\ w - y - 3z &= 0 \\ 2w + 3x + y + z &= 0 \\ -2w + x + 3y - 2z &= 0 \end{aligned}$$

## Hint

The first equation involves only $x$, $y$, $z$ and the second expresses $w$ through $y$ and $z$. Substitute both into the remaining equations.

## Solution

The first equation gives $x = -y - 2z$ and the second gives $w = y + 3z$. Substituting into the third:
$$2(y + 3z) + 3(-y - 2z) + y + z = z = 0,$$
and the fourth becomes
$$-2(y + 3z) + (-y - 2z) + 3y - 2z = -10z = 0,$$
which adds nothing beyond $z = 0$. With $z = 0$ the variable $y$ is free: $w = y$, $x = -y$. Writing $y = t$: $w = t$, $x = -t$, $y = t$, $z = 0$.
