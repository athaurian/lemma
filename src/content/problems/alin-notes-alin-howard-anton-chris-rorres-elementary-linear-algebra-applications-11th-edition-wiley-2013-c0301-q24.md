---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

Can an invertible matrix operator on $\mathbb{R}^2$ map a square region into a triangular region? Justify your answer.

## Hint

Use Theorem 4.11.1: an invertible matrix operator maps line segments to line segments and preserves collinearity in both directions.

## Solution

No. Let $A$ be invertible and let $S$ be the square region with vertices $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$ (any square is handled the same way after translation and scaling).

The four vertices map to

$$(0,0), \quad A e_1, \quad A e_2, \quad A(e_1 + e_2),$$

and these four points are distinct because $A$ is one-to-one. No three of them are collinear: by Theorem 4.11.1(e), three image points lie on a line exactly when the three original points do, and no three vertices of a square are collinear.

By Theorem 4.11.1(d), each edge of the square maps to the segment joining the images of its endpoints. Hence the image of the square is the parallelogram with those four vertices, and it has four extreme points. A triangular region has only three extreme points (its vertices), so the image cannot be a triangle. In short, an invertible linear operator maps a square region to a parallelogram, never to a triangle.
