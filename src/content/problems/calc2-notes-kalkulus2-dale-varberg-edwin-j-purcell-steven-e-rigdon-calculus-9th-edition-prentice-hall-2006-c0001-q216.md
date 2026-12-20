---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q216.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source is a scanned page, so the figure is a monochrome raster crop of the original (no TikZ source exists)."
---

## Problem

55. The ceiling of an attic makes an angle of $30^\circ$ with the floor. A pipe of radius 2 inches is placed along the edge of the attic in such a way that one side of the pipe touches the ceiling and another side touches the floor (see Figure 17). What is the distance $d$ from the edge of the attic to where the pipe touches the floor?

![Figure from the source page](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q216-fig1-fallback.png)

## Hint

The pipe's center is 2 inches above the floor and 2 inches from the ceiling, so it lies on the angle bisector of the $30^\circ$ angle.

## Solution

Put the edge of the attic at the origin, the floor on the $x$-axis, and the ceiling on the line $y=\frac{x}{\sqrt{3}}$ (angle $30^\circ$).

The pipe has radius $2$, so its center is $C=(d,2)$, where $d$ is the point where the pipe touches the floor. Tangency to the ceiling means the distance from $C$ to the line $x-\sqrt{3}\,y=0$ is $2$:

$$\frac{\left|d-\sqrt{3}\cdot 2\right|}{\sqrt{1+3}}=2 \Longrightarrow d-2\sqrt{3}=4$$

(the center lies below the ceiling, so $d>2\sqrt{3}$). Hence

$$d=4+2\sqrt{3}\approx 7.46 \text{ inches}$$
