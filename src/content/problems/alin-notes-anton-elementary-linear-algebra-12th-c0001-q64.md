---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system for $x$, $y$, and $z$.

$$\begin{aligned} 1/x + 2/y - 4/z &= 1 \\ 2/x + 3/y + 8/z &= 0 \\ -1/x + 9/y + 10/z &= 5 \end{aligned}$$

## Hint

The system is linear in the reciprocals $u = 1/x$, $v = 1/y$, $w = 1/z$. Solve for $u$, $v$, $w$ first, then invert.

## Solution

With $u = 1/x$, $v = 1/y$, $w = 1/z$:
$$\begin{aligned} u + 2v - 4w &= 1 \\ 2u + 3v + 8w &= 0 \\ -u + 9v + 10w &= 5 \end{aligned}$$
From the first equation $u = 1 - 2v + 4w$. Substituting into the second gives $-v + 16w = -2$, and into the third gives $11v + 6w = 6$. Then $v = 16w + 2$ and
$$11(16w + 2) + 6w = 6 \implies 182w = -16 \implies w = -\frac{8}{91},$$
so $v = \frac{54}{91}$ and $u = -\frac{7}{13}$.

Inverting: $x = -\frac{13}{7}$, $y = \frac{91}{54}$, $z = -\frac{91}{8}$.
