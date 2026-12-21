---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 91
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q91.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the planes
$$3x - y + 6z = 7$$
and
$$-6x + 2y - 12z = 1$$
are parallel, and find the distance between them.

## Hint

Parallel planes have proportional normal vectors. For the distance, put both equations in the same normalized form.

## Solution

The normals are $(3, -1, 6)$ and $(-6, 2, -12) = -2(3, -1, 6)$, so the planes are parallel.

Divide the second equation by $-2$: $3x - y + 6z = -\tfrac{1}{2}$. The distance between $3x - y + 6z = 7$ and $3x - y + 6z = -\tfrac{1}{2}$ is
$$d = \frac{|7 - (-\tfrac{1}{2})|}{\sqrt{9 + 1 + 36}} = \frac{\tfrac{15}{2}}{\sqrt{46}} = \frac{15}{2\sqrt{46}}.$$
