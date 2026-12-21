---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

A function of the form $f(x) = mx + b$ is commonly called a "linear function" because the graph of $y = mx + b$ is a line. Is $f$ a matrix transformation on $R$?

## Hint

Every matrix transformation on $R$ satisfies $T(0) = 0$.

## Solution

A matrix transformation on $R$ is multiplication by a $1 \times 1$ matrix $[m]$, that is, $f(x) = mx$. So $f(x) = mx + b$ is a matrix transformation if and only if $b = 0$. If $b \neq 0$, then $f(0) = b \neq 0$, so $f$ is not linear in the matrix-transformation sense.
