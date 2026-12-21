---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q149.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

How should the coefficients $a$, $b$, and $c$ be chosen so that the system
$$\begin{aligned} ax + by - 3z &= -3 \\ -2x - by + cz &= -1 \\ ax + 3y - cz &= -3 \end{aligned}$$
has the solution $x = 1$, $y = -1$, and $z = 2$?

## Hint

Substitute the given solution into all three equations. The result is a linear system for $a$, $b$, and $c$.

## Solution

Substituting $x = 1$, $y = -1$, $z = 2$ gives
$$\begin{aligned} a - b - 6 &= -3 \\ -2 + b + 2c &= -1 \\ a - 3 - 2c &= -3 \end{aligned}$$
that is,
$$\begin{aligned} a - b &= 3 \\ b + 2c &= 1 \\ a - 2c &= 0 \end{aligned}$$

The third equation gives $a = 2c$, and the first gives $b = 2c - 3$. Substituting into the second: $2c - 3 + 2c = 1$, so $4c = 4$ and $c = 1$. Then $a = 2$ and $b = -1$.

With $a = 2$, $b = -1$ and $c = 1$, the system is $2x - y - 3z = -3$, $-2x + y + z = -1$, $2x + 3y - z = -3$, and $(1, -1, 2)$ indeed satisfies it.
