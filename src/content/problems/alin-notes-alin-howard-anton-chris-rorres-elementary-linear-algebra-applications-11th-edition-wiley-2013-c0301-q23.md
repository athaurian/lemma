---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is vector line art with no TikZ source, so the diagram is a monochrome raster crop of the original page."
---

## Problem

Draw a figure showing the italicized letter "T" that results when the letter in the accompanying figure is sheared by a factor $\frac{1}{4}$ in the $x$-direction.

![Letter T with top bar from x = 0 to 1 at y = 1, stem from x = .45 to .55 down to the x-axis, labeled (0, .90), (.45, 0), (.55, 0)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q23-fig1-fallback.png)

## Hint

A shear in the $x$-direction by a factor $k$ sends $(x,y)$ to $(x+ky,\,y)$. Every point moves horizontally in proportion to its height, and points on the $x$-axis stay fixed.

## Solution

The shear is the linear map $(x,y)\mapsto (x+\tfrac14 y,\, y)$. The letter in the figure is the union of a horizontal top bar and a vertical stem:

- the top bar occupies $0\le x\le 1$ between $y=0.90$ and $y=1$,
- the stem occupies $0.45\le x\le 0.55$ between $y=0$ and $y=0.90$.

Applying the shear to the vertices gives:

$$\begin{aligned} &(0,1)\mapsto (0.25,1), && (1,1)\mapsto (1.25,1), \\ &(0,0.90)\mapsto (0.225,0.90), && (1,0.90)\mapsto (1.225,0.90), \\ &(0.45,0)\mapsto (0.45,0), && (0.55,0)\mapsto (0.55,0), \\ &(0.45,0.90)\mapsto (0.675,0.90), && (0.55,0.90)\mapsto (0.775,0.90). \end{aligned}$$

To draw the result, plot these eight image points and connect them as the original was connected: the top bar becomes the parallelogram with corners $(0.25,1)$, $(1.25,1)$, $(1.225,0.90)$, $(0.225,0.90)$, and the stem becomes the parallelogram with corners $(0.45,0)$, $(0.55,0)$, $(0.775,0.90)$, $(0.675,0.90)$. The base of the stem does not move, while the top of the letter is shifted right by $\frac14$ of its height, so the whole letter leans to the right.