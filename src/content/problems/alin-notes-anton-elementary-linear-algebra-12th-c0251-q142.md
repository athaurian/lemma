---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 142
question_label: "4.8 Exercise 23"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q142.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. The equation $x + y + z = 1$ can be viewed as a linear system of one equation in three unknowns. Express a general solution of this equation as a particular solution plus a general solution of the associated homogeneous equation.

b. Give a geometric interpretation of the result in part (a).

## Hint

The homogeneous equation is $x + y + z = 0$. Find one solution of the nonhomogeneous equation and add the general homogeneous solution.

## Solution

**a.** A particular solution is $\mathbf{x}_0 = (1, 0, 0)$. The homogeneous equation $x + y + z = 0$ has the general solution
$$\mathbf{x}_h = s(-1, 1, 0) + t(-1, 0, 1).$$
Hence the general solution is
$$\mathbf{x} = (1, 0, 0) + s(-1, 1, 0) + t(-1, 0, 1).$$

**b.** The solutions of $x + y + z = 1$ form the plane through $(1, 0, 0)$ that is parallel to the plane $x + y + z = 0$ (the null space of the coefficient matrix). The general solution is that plane translated by the particular solution.
