---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q287"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 43
question_label: "10.2 Exercise 43"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q287.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

A doorway in the shape of an elliptical arch (a half-ellipse) is $10$ feet wide and $4$ feet high at the center. A box $2$ feet high is to be pushed through the doorway. How wide can the box be?

## Hint

Put the center of the arch at the origin. The semi-width is $a = 5$ and the height is $b = 4$, and the top of a $2$-foot box touches the arch where $y = 2$.

## Solution

Place the origin at the center of the floor line of the doorway. The elliptical arch is the upper half of

$$\frac{x^2}{25} + \frac{y^2}{16} = 1,$$

since the full width is $2a = 10$ and the height is $b = 4$. A box of height $2$ fits where the arch is at least $2$ feet high, so set $y = 2$:

$$\frac{x^2}{25} = 1 - \frac{4}{16} = \frac{3}{4} \implies x^2 = \frac{75}{4} \implies x = \frac{5\sqrt{3}}{2}.$$

The arch is at least $2$ feet high between $x = -\frac{5\sqrt{3}}{2}$ and $x = \frac{5\sqrt{3}}{2}$, so the box can be

$$2x = 5\sqrt{3} \approx 8.66 \text{ feet}$$

wide.
