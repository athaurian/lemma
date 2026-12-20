---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q212"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

51. Show that the midpoint of the hypotenuse of any right triangle is equidistant from the three vertices.

## Hint

Place the right angle at the origin and compute the distance from the midpoint of the hypotenuse to each vertex.

## Solution

Place the right angle at the origin with legs along the axes: vertices $O=(0,0)$, $A=(a,0)$, $B=(0,b)$ with $a,b>0$. The hypotenuse is $AB$ and its midpoint is

$$M=\left(\frac{a}{2},\frac{b}{2}\right)$$

Then

$$MO=\sqrt{\frac{a^2}{4}+\frac{b^2}{4}}=\frac{\sqrt{a^2+b^2}}{2}$$

$$MA=\sqrt{\left(\frac{a}{2}-a\right)^2+\frac{b^2}{4}}=\frac{\sqrt{a^2+b^2}}{2}$$

$$MB=\sqrt{\frac{a^2}{4}+\left(\frac{b}{2}-b\right)^2}=\frac{\sqrt{a^2+b^2}}{2}$$

All three distances are equal, so $M$ is equidistant from the three vertices.
