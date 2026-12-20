---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 53
question_label: "10.2 Exercise 53"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

The slope of the tangent line to the hyperbola

$$2x^2 - 7y^2 - 35 = 0$$

at two points on the hyperbola is $-\frac{2}{3}$. What are the coordinates of the points of tangency?

## Hint

Differentiate implicitly to get the slope $\frac{2x}{7y}$ at $(x_0, y_0)$, set it equal to $-\frac{2}{3}$, and combine with the equation of the hyperbola.

## Solution

Differentiate $2x^2 - 7y^2 = 35$ implicitly:

$$4x - 14y\,y' = 0 \implies y' = \frac{2x}{7y}.$$

At a point of tangency $(x_0, y_0)$,

$$\frac{2x_0}{7y_0} = -\frac{2}{3} \implies 6x_0 = -14y_0 \implies x_0 = -\frac{7}{3}y_0.$$

Substitute into $2x^2 - 7y^2 = 35$:

$$2\cdot\frac{49y_0^2}{9} - 7y_0^2 = 35 \implies \frac{98 - 63}{9}y_0^2 = 35 \implies \frac{35}{9}y_0^2 = 35 \implies y_0^2 = 9.$$

So $y_0 = \pm 3$ and $x_0 = \mp 7$. The points of tangency are

$$(7, -3) \quad \text{and} \quad (-7, 3).$$
