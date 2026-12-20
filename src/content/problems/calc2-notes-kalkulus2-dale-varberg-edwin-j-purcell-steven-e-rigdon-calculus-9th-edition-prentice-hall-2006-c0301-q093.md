---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q093"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if a vertical dam in the shape of a rectangle is divided in half by means of a diagonal, the total force exerted by the water on one half of the dam is twice that on the other half. Assume the top edge of the dam is even with the surface of the water.

## Hint

Put the top edge at the water surface, let $y$ be the depth, and compute the force on each triangle from its width at depth $y$.

## Solution

Let the dam be $W$ wide and $H$ high, with its top edge at the water surface, and let $y$ be the depth. A diagonal from one top corner to the opposite bottom corner splits the rectangle into two triangles.

At depth $y$ the diagonal is at horizontal distance $\frac{W}{H}y$ from one side. One triangle has width $\frac{W}{H}y$ at that depth, so

$$F_1 = \delta\int_0^H \frac{W}{H}y\cdot y\,dy = \delta\frac{W}{H}\cdot\frac{H^3}{3} = \frac{\delta WH^2}{3}.$$

The other triangle has width $W\left(1-\frac{y}{H}\right)$, so

$$F_2 = \delta\int_0^H W\left(1-\frac{y}{H}\right)y\,dy = \delta W\left(\frac{H^2}{2}-\frac{H^2}{3}\right) = \frac{\delta WH^2}{6}.$$

Thus $F_1 = 2F_2$, as claimed. For comparison, the whole rectangle carries $\frac{\delta WH^2}{2} = F_1+F_2$.

\boxed{F_1 = 2F_2}
