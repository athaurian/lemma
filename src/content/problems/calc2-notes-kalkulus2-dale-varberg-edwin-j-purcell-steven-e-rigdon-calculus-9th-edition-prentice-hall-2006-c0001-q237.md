---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q237"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 76
question_label: "76"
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

76. Show that the line segments joining the midpoints of adjacent sides of any quadrilateral (four-sided polygon) form a parallelogram.

## Hint

Use vector midpoints $\frac{A+B}{2}$ and compare opposite sides of the midpoint quadrilateral.

## Solution

Let the quadrilateral have vertices $A$, $B$, $C$, $D$ in order. The midpoints of the sides are

$$M_1=\frac{A+B}{2},\quad M_2=\frac{B+C}{2},\quad M_3=\frac{C+D}{2},\quad M_4=\frac{D+A}{2}$$

Then

$$M_2-M_1=\frac{C-A}{2},\qquad M_3-M_4=\frac{C-A}{2}$$

So the side $M_1M_2$ and the opposite side $M_4M_3$ are parallel and equal in length. A quadrilateral with one pair of opposite sides parallel and equal is a parallelogram. (Similarly $M_3-M_2=M_4-M_1=\frac{D-B}{2}$.)
