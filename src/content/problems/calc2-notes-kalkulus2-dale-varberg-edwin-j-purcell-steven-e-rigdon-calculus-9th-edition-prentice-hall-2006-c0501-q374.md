---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q374"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 53
question_label: "10.3 Exercise 53"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q374.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

A curve $C$ goes through the three points $(-1,2)$, $(0,0)$, and $(3,6)$. Find an equation for $C$ if $C$ is

(a) a vertical parabola.
(b) a horizontal parabola.
(c) a circle.

## Hint

Write the general equation of each type with unknown coefficients and impose the three points.

## Solution

(a) A vertical parabola has the form $y = ax^2 + bx + c$. The point $(0,0)$ gives $c = 0$. The other points give

$$a - b = 2 \quad \text{and} \quad 9a + 3b = 6.$$

From the first equation $b = a - 2$, so $9a + 3a - 6 = 6$ and hence $a = 1$ and $b = -1$. Thus

$$y = x^2 - x.$$

(b) A horizontal parabola has the form $x = ay^2 + by + c$. Again $c = 0$, and the points give

$$4a + 2b = -1 \quad \text{and} \quad 36a + 6b = 3.$$

The second equation is $12a + 2b = 1$. Subtracting the first gives $8a = 2$, so $a = \frac{1}{4}$ and $b = -1$. Thus

$$x = \frac{y^2}{4} - y.$$

(c) A circle has the form $x^2 + y^2 + Dx + Ey + F = 0$. The point $(0,0)$ gives $F = 0$. The other points give

$$-D + 2E = -5 \quad \text{and} \quad 3D + 6E = -45.$$

The second equation is $D + 2E = -15$. Adding the first gives $4E = -20$, so $E = -5$ and $D = -5$. Thus

$$x^2 + y^2 - 5x - 5y = 0.$$
