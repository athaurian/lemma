---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the system of equations
$$\begin{aligned} ax + by &= 0 \\ cx + dy &= 0 \\ ex + fy &= 0 \end{aligned}$$
Discuss the relative positions of the lines $ax + by = 0$, $cx + dy = 0$, and $ex + fy = 0$ when the system has only the trivial solution and when it has nontrivial solutions.

## Hint

Each equation is a line through the origin. A nontrivial solution is a nonzero point shared by all three lines.

## Solution

Every line $ax + by = 0$ passes through the origin, so the trivial solution is always a common point.

- Only the trivial solution. No nonzero point lies on all three lines. Two distinct lines through the origin meet only at the origin, so at least two of the three lines are distinct: they do not all coincide.
- Nontrivial solutions. There is a nonzero point $(x_0, y_0)$ on all three lines. A line through the origin is determined by any one of its nonzero points, so all three lines are the same line: they coincide.

In short, the system has nontrivial solutions exactly when the three lines coincide, and only the trivial solution otherwise.
