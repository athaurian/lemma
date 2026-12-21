---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q103.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

23. Let $P$ be the point $(2, 3, -2)$ and $Q$ the point $(7, -4, 1)$.

a. Find the midpoint of the line segment connecting the points $P$ and $Q$.

b. Find the point on the line segment connecting the points $P$ and $Q$ that is $\frac{3}{4}$ of the way from $P$ to $Q$.

## Hint

The midpoint is $\frac{1}{2}(P + Q)$, and the point $\frac{3}{4}$ of the way from $P$ to $Q$ is $P + \frac{3}{4}(Q - P)$.

## Solution

a. $\frac{1}{2}[(2, 3, -2) + (7, -4, 1)] = \left(\frac{9}{2}, -\frac{1}{2}, -\frac{1}{2}\right)$.

b. $Q - P = (5, -7, 3)$, so the point is $(2, 3, -2) + \frac{3}{4}(5, -7, 3) = \left(\frac{23}{4}, -\frac{9}{4}, \frac{1}{4}\right)$.
