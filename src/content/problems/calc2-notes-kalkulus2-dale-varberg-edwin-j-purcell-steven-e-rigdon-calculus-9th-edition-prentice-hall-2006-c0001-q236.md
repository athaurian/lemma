---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 75
question_label: "75"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

75. Show that the line through the midpoints of two sides of a triangle is parallel to the third side. Hint: You may assume that the triangle has vertices at $(0,0)$, $(a,0)$, and $(b,c)$.

## Hint

Compute the two midpoints and compare slopes.

## Solution

Take the vertices $O=(0,0)$, $A=(a,0)$, $B=(b,c)$ with $c\neq 0$. The midpoints of $OA$ and $AB$ are

$$M_1=\left(\frac{a}{2},0\right),\qquad M_2=\left(\frac{a+b}{2},\frac{c}{2}\right)$$

The slope of $M_1M_2$ is

$$\frac{\frac{c}{2}-0}{\frac{a+b}{2}-\frac{a}{2}}=\frac{c/2}{b/2}=\frac{c}{b}$$

which is exactly the slope of the third side $OB$ (from $(0,0)$ to $(b,c)$). Equal slopes mean the lines are parallel.
