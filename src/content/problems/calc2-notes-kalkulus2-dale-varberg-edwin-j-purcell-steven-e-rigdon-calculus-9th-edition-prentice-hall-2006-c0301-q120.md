---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, divide the indicated region into rectangular pieces and assume that the moments $M_x$ and $M_y$ of the whole region can be found by adding the corresponding moments of the pieces. (See Problems 19-20.) Use this to find the centroid of each region.

## Hint

Read the vertices from the figure and write the region as a large rectangle minus a smaller rectangle, then subtract moments.

## Solution

The region in the figure is the L-shaped polygon with vertices $(-2,1)$, $(2,1)$, $(2,0)$, $(1,0)$, $(1,-1)$, $(-2,-1)$. It is the rectangle $[-2,2]\times[-1,1]$ of area 8 and centroid $(0,0)$, with the square $[1,2]\times[-1,0]$ of area 1 and centroid $\left(\frac{3}{2}, -\frac{1}{2}\right)$ removed.

Subtracting the moments of the removed square,

$$A = 8 - 1 = 7, \qquad M_y = 8(0) - 1\cdot\frac{3}{2} = -\frac{3}{2}, \qquad M_x = 8(0) - 1\cdot\left(-\frac{1}{2}\right) = \frac{1}{2}.$$

Therefore

$$\bar{x} = \frac{-3/2}{7} = -\frac{3}{14}, \qquad \bar{y} = \frac{1/2}{7} = \frac{1}{14}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(-\frac{3}{14}, \frac{1}{14}\right)}$$
