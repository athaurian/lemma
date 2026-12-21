---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 44
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

In each part express the vector as a linear combination of $\mathbf{p}_1 = 2 + x + 4x^2$, $\mathbf{p}_2 = 1 - x + 3x^2$, and $\mathbf{p}_3 = 3 + 2x + 5x^2$.

(a) $-9 - 7x - 15x^2$

(b) $6 + 11x + 6x^2$

(c) $0$

(d) $7 + 8x + 9x^2$

## Hint

Match coefficients of $1$, $x$, and $x^2$: each part becomes a $3 \times 3$ linear system.

## Solution

Write $a\mathbf{p}_1 + b\mathbf{p}_2 + c\mathbf{p}_3 = (2a + b + 3c) + (a - b + 2c)x + (4a + 3b + 5c)x^2$ and solve for each target.

(a) $a = -2$, $b = 1$, $c = -2$: $-9 - 7x - 15x^2 = -2\mathbf{p}_1 + \mathbf{p}_2 - 2\mathbf{p}_3$.

(b) $a = 4$, $b = -5$, $c = 1$: $6 + 11x + 6x^2 = 4\mathbf{p}_1 - 5\mathbf{p}_2 + \mathbf{p}_3$.

(c) $0 = 0\mathbf{p}_1 + 0\mathbf{p}_2 + 0\mathbf{p}_3$.

(d) $a = 0$, $b = -2$, $c = 3$: $7 + 8x + 9x^2 = -2\mathbf{p}_2 + 3\mathbf{p}_3$.
