---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q22.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Find a homogeneous linear system of two equations in three unknowns whose solution space consists of those vectors in $\mathbb{R}^3$ that are orthogonal to $\mathbf{a} = (-3, 2, -1)$ and $\mathbf{b} = (0, -2, -2)$.

(b) What kind of geometric object is the solution space?

(c) Find a general solution of the system obtained in part (a), and confirm that Theorem 3.4.3 holds.

## Hint

Write $\mathbf{a} \cdot \mathbf{x} = 0$ and $\mathbf{b} \cdot \mathbf{x} = 0$. The two coefficient vectors are not parallel, so the solution space is a line through the origin.

## Solution

(a) The conditions are
$$-3x + 2y - z = 0, \qquad -2y - 2z = 0.$$

(b) The coefficient vectors are not parallel, so the solution space is a straight line through the origin.

(c) From $-2y - 2z = 0$ we get $y = -z$. Substituting into the first equation gives $-3x - 2z - z = 0$, so $x = -z$. Writing $z = t$,
$$\mathbf{x} = (-t, -t, t) = t(-1, -1, 1).$$
Check with the rows: $(-3, 2, -1) \cdot (-1, -1, 1) = 3 - 2 - 1 = 0$ and $(0, -2, -2) \cdot (-1, -1, 1) = 2 - 2 = 0$, confirming Theorem 3.4.3.
