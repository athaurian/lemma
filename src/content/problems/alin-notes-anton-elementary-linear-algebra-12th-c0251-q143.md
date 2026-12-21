---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 143
question_label: "4.8 Exercise 24"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q143.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. The equation $x + y = 1$ can be viewed as a linear system of one equation in two unknowns. Express a general solution of this equation as a particular solution plus a general solution of the associated homogeneous system.

b. Give a geometric interpretation of the result in part (a).

## Hint

The homogeneous equation is $x + y = 0$, whose solutions form a line through the origin.

## Solution

**a.** A particular solution is $(1, 0)$. The homogeneous equation $x + y = 0$ has the general solution $s(-1, 1)$. Hence
$$\mathbf{x} = (1, 0) + s(-1, 1).$$

**b.** The solutions of $x + y = 1$ form the line through $(1, 0)$ parallel to the line $x + y = 0$. The particular solution translates the null space line to this parallel line.
