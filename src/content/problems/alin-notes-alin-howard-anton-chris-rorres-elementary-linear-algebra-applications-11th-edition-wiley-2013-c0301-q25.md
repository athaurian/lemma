---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

Find the image of the triangle with vertices $(0,0)$, $(1,1)$, $(2,0)$ under multiplication by

$$A = \begin{bmatrix} 2 & -1 \\ 0 & 0 \end{bmatrix}.$$

Does your answer violate part (e) of Theorem 4.11.1? Explain.

## Hint

Apply $A$ to the three vertices. The image of a triangle is the convex hull of the images of its vertices.

## Solution

Applying $A$ to the vertices gives

$$(0,0) \mapsto (0,0), \qquad (1,1) \mapsto (2 - 1, 0) = (1,0), \qquad (2,0) \mapsto (4,0).$$

Because $A$ is linear, the image of the triangle (the convex hull of its vertices) is the convex hull of these three points, namely the line segment on the $x$-axis from

$$(0,0) \quad \text{to} \quad (4,0).$$

This does not violate part (e) of Theorem 4.11.1. That part says that for an invertible matrix, three points map onto a line exactly when they already lie on one. Here the three original points are not collinear, yet their images are, and indeed

$$\det A = 2 \cdot 0 - (-1) \cdot 0 = 0,$$

so $A$ is not invertible and the theorem does not apply.
