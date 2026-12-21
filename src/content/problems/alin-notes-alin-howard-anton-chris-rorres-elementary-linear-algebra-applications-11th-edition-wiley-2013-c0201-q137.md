---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 137
question_label: "23"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---

## Problem

The accompanying figure shows a rectangular $xy$-coordinate system determined by the unit basis vectors $\mathbf{i}$ and $\mathbf{j}$ and an $x'y'$-coordinate system determined by unit basis vectors $\mathbf{u}_1$ and $\mathbf{u}_2$. Find the $x'y'$-coordinates of the points whose $xy$-coordinates are given.

(a) $(\sqrt{3}, 1)$

(b) $(1, 0)$

(c) $(0, 1)$

(d) $(a, b)$

![Axes with u1 at 30 degrees to the x-axis and u2 along the y-axis](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q137-fig1-fallback.png)

## Hint

From the figure, $\mathbf{u}_1 = (\cos 30^\circ, \sin 30^\circ) = (\sqrt{3}/2, 1/2)$ and $\mathbf{u}_2 = \mathbf{j} = (0,1)$. Solve $(x,y) = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$.

## Solution

From the figure, $\mathbf{u}_1 = (\sqrt{3}/2, 1/2)$ and $\mathbf{u}_2 = (0,1)$. For a point $(x,y)$,
$$(x, y) = c_1\mathbf{u}_1 + c_2\mathbf{u}_2 = \Big(\frac{\sqrt{3}}{2}c_1, \; \frac{1}{2}c_1 + c_2\Big).$$
Hence $c_1 = \frac{2x}{\sqrt{3}}$ and $c_2 = y - \frac{x}{\sqrt{3}}$.

(a) $(\sqrt{3}, 1)$: $c_1 = 2$, $c_2 = 1 - 1 = 0$, so the coordinates are $(2, 0)$.

(b) $(1, 0)$: $c_1 = \frac{2}{\sqrt{3}}$, $c_2 = -\frac{1}{\sqrt{3}}$.

(c) $(0, 1)$: $c_1 = 0$, $c_2 = 1$.

(d) $(a, b)$: $c_1 = \frac{2a}{\sqrt{3}}$, $c_2 = b - \frac{a}{\sqrt{3}}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 23. (a) $(2, 0)$ (b) $(2/\sqrt{3}, -1/\sqrt{3})$ (c) $(0, 1)$ (d) $(2a/\sqrt{3}, b - a/\sqrt{3})$
