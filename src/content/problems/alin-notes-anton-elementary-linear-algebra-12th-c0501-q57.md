---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 23
question_label: "23"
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
audit_notes:
  - "The source figure is a simple line drawing of the letter T. The solution lists the vertex coordinates instead of embedding a rendered diagram."
---

## Problem

Draw a figure showing the italicized letter "T" that results when the letter in the accompanying figure is sheared by a factor $\frac{1}{4}$ in the $x$-direction.

## Hint

The shear is $(x, y) \mapsto (x + y/4, y)$. Apply it to each vertex of the letter: the top bar runs from $(0, 0.9)$ to $(1, 0.9)$, and the stem from $(0.45, 0)$ to $(0.55, 0.9)$.

## Solution

Under $(x, y) \mapsto (x + y/4, y)$ each vertex moves right by $y/4$:

- top bar: $(0, 0.9) \mapsto (0.225, 0.9)$ and $(1, 0.9) \mapsto (1.225, 0.9)$.
- stem bottom: $(0.45, 0) \mapsto (0.45, 0)$ and $(0.55, 0) \mapsto (0.55, 0)$.
- stem top: $(0.45, 0.9) \mapsto (0.675, 0.9)$ and $(0.55, 0.9) \mapsto (0.775, 0.9)$.

The sheared letter is a slanted "T" whose top bar is shifted right by $0.225$ and whose stem is leaning to the right, since points higher up move farther right.
