---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–28, what condition, if any, must $a$, $b$, and $c$ satisfy for the linear system to be consistent?

$$\begin{aligned} x + 3y - z &= a \\ x + y + 2z &= b \\ 2y - 3z &= c \end{aligned}$$

## Hint

Eliminate $x$ by subtracting the first equation from the second, then compare with the third equation, which already involves only $y$ and $z$.

## Solution

Subtracting the first equation from the second gives $-2y + 3z = b - a$. The third equation is $2y - 3z = c$, which is the negative of that left side. Adding the two gives
$$0 = (b - a) + c,$$
so the system is consistent exactly when $a = b + c$.
