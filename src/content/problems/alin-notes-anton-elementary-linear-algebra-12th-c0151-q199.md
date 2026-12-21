---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 47
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q199.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 197 / book p. 183)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Find the lengths of the sides and the interior angles of the triangle in $R^4$ whose vertices are

$$P(2, 4, 2, 4, 2), \quad Q(6, 4, 4, 4, 6), \quad R(5, 7, 5, 7, 2).$$

## Hint

Compute the three side vectors as differences of the vertices, then use the dot product to find the angles.

## Solution

$$Q - P = (4, 0, 2, 0, 4), \quad R - P = (3, 3, 3, 3, 0), \quad R - Q = (-1, 3, 1, 3, -4).$$

Their lengths are all

$$\sqrt{16 + 0 + 4 + 0 + 16} = \sqrt{9 + 9 + 9 + 9 + 0} = \sqrt{1 + 9 + 1 + 9 + 16} = 6.$$

So the triangle is equilateral with side lengths $6$, and each interior angle is $60^\circ$. For example, at $P$,

$$\cos\angle QPR = \frac{(Q - P)\cdot(R - P)}{6 \cdot 6} = \frac{12 + 0 + 6 + 0 + 0}{36} = \frac{1}{2},$$

so $\angle QPR = 60^\circ$.
