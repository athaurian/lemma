---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

Draw a figure that shows the image of the triangle with vertices $(0, 0), (1, 0)$, and $(0.5, 1)$ under a shear by a factor of 2 in the $x$-direction.

## Hint

The shear is $(x, y) \mapsto (x + 2y, y)$, so apply it to the three vertices.

## Solution

Applying $(x, y) \mapsto (x + 2y, y)$:

$$(0, 0) \mapsto (0, 0), \quad (1, 0) \mapsto (1, 0), \quad (0.5, 1) \mapsto (2.5, 1).$$

The image is the triangle with vertices $(0, 0), (1, 0), (2.5, 1)$: the base stays on the $x$-axis and the apex is pushed to the right, while all heights are unchanged.
