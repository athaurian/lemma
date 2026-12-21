---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, solve the system by Gaussian elimination.

$$\begin{aligned} x - y + 2z - w &= -1 \\ 2x + y - 2z - 2w &= -2 \\ -x + 2y - 4z + w &= 1 \\ 3x - 3w &= -3 \end{aligned}$$

## Hint

The last equation involves only $x$ and $w$, so it expresses $x$ through $w$. Substitute it into the others and watch the remaining equations collapse.

## Solution

The last equation is $3x - 3w = -3$, that is $x = w - 1$.

Substitute into the first equation:
$$(w - 1) - y + 2z - w = -1 \implies -y + 2z = 0 \implies y = 2z.$$
The second equation becomes
$$2(w - 1) + 2z - 2z - 2w = -2 \implies -2 = -2,$$
and the third becomes
$$-(w - 1) + 4z - 4z + w = 1 \implies 1 = 1,$$
so both are satisfied for every choice of the free variables.

General solution: $x = w - 1$, $y = 2z$, with $z$ and $w$ free. Writing $z = s$, $w = t$: $x = t - 1$, $y = 2s$, $z = s$, $w = t$.
