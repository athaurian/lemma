---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 122)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The figure is kept as a monochrome raster crop of the source page."
---

## Problem

The accompanying figure shows a network of one-way streets with traffic flowing in the directions indicated. The flow rates along the streets are measured as the average number of vehicles per hour.

(a) Set up a linear system whose solution provides the unknown flow rates.
(b) Solve the system for the unknown flow rates.
(c) Is it possible to close the road from $A$ to $B$ for construction and keep traffic flowing on the other streets? Explain.

![Street network with unknown flows x1 to x7, junctions A and B, and known rates 500, 300, 200, 100, 600, 400, 350, 600, 400, 450](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q98-fig1-fallback.png)

## Hint

Write conservation at each of the six intersections and check which unknowns must stay nonnegative.

## Solution

(a) At the top-left, top-middle, top-right, bottom-left, bottom-middle and bottom-right intersections:
$$\begin{aligned} 500 + 300 &= x_1 + x_3 \\ x_1 + x_4 &= x_2 + 200 \\ x_2 + 100 &= x_5 + 600 \\ x_3 + x_6 &= 400 + 350 \\ x_7 + 600 &= x_4 + x_6 \\ x_5 + 450 &= x_7 + 400 \end{aligned}$$

(b) The system has two free parameters. Writing $x_3 = t$ and $x_7 = u$:
$$\begin{aligned} x_1 &= 800 - t \\ x_2 &= 450 + u \\ x_3 &= t \\ x_4 &= t + u - 150 \\ x_5 &= u - 50 \\ x_6 &= 750 - t \\ x_7 &= u \end{aligned}$$

(c) Closing $A$ to $B$ means $x_1 = 0$, so $t = 800$. Then $x_6 = 750 - 800 = -50$, which is impossible for a one-way street. So the road cannot be closed while keeping traffic flowing everywhere. The relation $x_6 = x_1 - 50$ shows that $x_1$ must be at least $50$ even in the best case.
