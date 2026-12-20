---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 108)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---
## Problem

The accompanying figure shows a network of one-way streets with traffic flowing in the directions indicated. The flow rates along the streets are measured as the average number of vehicles per hour.

(a) Set up a linear system whose solution provides the unknown flow rates.

(b) Solve the system for the unknown flow rates.

(c) If the flow along the road from $A$ to $B$ must be reduced for construction, what is the minimum flow that is required to keep traffic flowing on all roads?

![Street network with unknown flows x1 to x4, junctions A and B, and known rates 300, 400, 750, 250, 400, 200, 100, 300](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q03-fig1-fallback.png)

## Hint

One conservation equation per junction, then express all unknowns in terms of one parameter.

## Solution

(a) At the top-left junction, at $A$, at the bottom-left junction, and at $B$:

$$\begin{aligned} 300 + x_2 &= 400 + x_3 \\ 750 + x_3 &= 250 + x_4 \\ 400 + x_2 &= 100 + x_1 \\ 200 + x_4 &= 300 + x_1 \end{aligned}$$

(b) From the first two equations $x_2 - x_3 = 100$ and $x_4 - x_3 = 500$. Writing $x_4 = s$:

$$x_1 = s - 100, \quad x_2 = s - 400, \quad x_3 = s - 500, \quad x_4 = s.$$

The fourth equation is consistent with these relations.

(c) Traffic must flow on all roads, so every unknown is nonnegative: $s \ge 100$, $s \ge 400$, $s \ge 500$ and $s \ge 0$. The strongest condition is $s \ge 500$, so the flow from $A$ to $B$ must be at least $500$ vehicles per hour (strictly more than $500$ if every road must carry positive traffic).

## Rubric Notes

Official answer key:

(a) $x_2 - x_3 = 100$, $x_3 - x_4 = -500$, $x_1 - x_2 = 300$, $-x_1 + x_4 = 100$.

(b) $x_1 = -100 + s$, $x_2 = -400 + s$, $x_3 = -500 + s$, $x_4 = s$.

(c) To keep the traffic flowing on all roads, the flow from $A$ to $B$ must exceed 500 vehicles per hour.
