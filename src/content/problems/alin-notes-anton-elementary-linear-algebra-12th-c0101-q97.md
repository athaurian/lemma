---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 3
question_label: "3"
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
(c) If the flow along the road from $A$ to $B$ must be reduced for construction, what is the minimum flow that is required to keep traffic flowing on all roads?

![Street network with unknown flows x1 to x4, junctions A and B, and known rates 300, 400, 750, 250, 400, 200, 100, 300](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q97-fig1-fallback.png)

## Hint

One conservation equation per junction, then express all unknowns in terms of one parameter.

## Solution

(a) Conservation of flow at each junction gives
$$\begin{aligned} 300 + x_2 &= 400 + x_3 \\ 750 + x_3 &= 250 + x_4 \\ 400 + x_2 &= 100 + x_1 \\ 200 + x_4 &= 300 + x_1 \end{aligned}$$

(b) From the first two equations $x_2 - x_3 = 100$ and $x_4 - x_3 = 500$. Writing $x_4 = s$:
$$x_1 = s - 100, \quad x_2 = s - 400, \quad x_3 = s - 500, \quad x_4 = s.$$
The fourth equation is consistent with these relations.

(c) Traffic must flow on all roads, so every unknown is nonnegative: $s \ge 100$, $s \ge 400$, $s \ge 500$ and $s \ge 0$. The strongest condition is $s \ge 500$, so the flow from $A$ to $B$ must be at least $500$ vehicles per hour (strictly more than $500$ if every road must carry positive traffic).
