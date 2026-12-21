---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

Draw a figure that shows the image of the triangle with vertices $(0,0)$, $(1,0)$, and $(0.5,1)$ under a shear by a factor of $2$ in the $x$-direction.

## Hint

A shear in the $x$-direction by a factor $2$ sends $(x, y)$ to $(x + 2y, y)$, so the $y$-coordinate of each vertex stays the same.

## Solution

The shear is multiplication by

$$A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix},$$

so $(x, y)$ maps to $(x + 2y, y)$. The vertices map to

$$(0,0) \mapsto (0,0), \qquad (1,0) \mapsto (1,0), \qquad (0.5,1) \mapsto (2.5,1).$$

The image is the triangle with vertices

$$(0,0), \quad (1,0), \quad (2.5,1).$$

Its base is the segment from $(0,0)$ to $(1,0)$ on the $x$-axis. Its apex is $(2.5,1)$. Compared with the original triangle, whose apex was at $(0.5,1)$, the figure is slanted to the right. Each point keeps its height and is shifted horizontally by twice its height.
