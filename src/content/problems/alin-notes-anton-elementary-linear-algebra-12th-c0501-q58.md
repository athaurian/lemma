---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

Can an invertible matrix operator on $R^2$ map a square region into a triangular region? Justify your answer.

## Hint

Recall that an invertible linear operator maps line segments to line segments and is one-to-one.

## Solution

No. If $T$ is invertible, it is one-to-one, and by Theorem 8.6.1(d) it maps each edge of the square (a line segment) onto a line segment joining the images of its endpoints. The four vertices map to four distinct points, and consecutive edges map to consecutive segments, so the image of the square is a quadrilateral (in fact a parallelogram) with four nonzero sides, not a triangle. A triangle would require two of the four image edges to collapse onto one another or a vertex to collapse, which one-to-one linearity prevents.
