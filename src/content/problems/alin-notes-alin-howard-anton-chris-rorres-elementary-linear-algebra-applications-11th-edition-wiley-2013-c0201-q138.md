---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 138
question_label: "24"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---

## Problem

The accompanying figure shows a rectangular $xy$-coordinate system and an $x'y'$-coordinate system with skewed axes. Assuming that 1-unit scales are used on all the axes, find the $x'y'$-coordinates of the points whose $xy$-coordinates are given.

(a) $(1, 1)$

(b) $(1, 0)$

(c) $(0, 1)$

(d) $(a, b)$

![Axes with x' along x and y' at 45 degrees](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q138-fig1-fallback.png)

## Hint

From the figure, $\mathbf{u}_1 = \mathbf{i} = (1,0)$ and $\mathbf{u}_2$ is the unit vector at $45^\circ$, $(\sqrt{2}/2, \sqrt{2}/2)$.

## Solution

From the figure, $\mathbf{u}_1 = (1,0)$ and $\mathbf{u}_2 = (\sqrt{2}/2, \sqrt{2}/2)$. For a point $(x,y)$,
$$(x, y) = c_1(1, 0) + c_2\Big(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\Big) = \Big(c_1 + \frac{\sqrt{2}}{2}c_2, \; \frac{\sqrt{2}}{2}c_2\Big).$$
Hence $c_2 = \sqrt{2}y$ and $c_1 = x - y$.

(a) $(1, 1)$: $(0, \sqrt{2})$.

(b) $(1, 0)$: $(1, 0)$.

(c) $(0, 1)$: $(-1, \sqrt{2})$.

(d) $(a, b)$: $(a - b, \sqrt{2}\,b)$.
