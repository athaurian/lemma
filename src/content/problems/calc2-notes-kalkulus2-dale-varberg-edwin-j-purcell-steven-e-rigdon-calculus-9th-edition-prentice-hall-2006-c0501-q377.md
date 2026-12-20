---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q377"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 56
question_label: "10.3 Exercise 56"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the equations of the parabola and hyperbola with vertex $(a,0)$ and focus $(c,0)$, $c > a > 0$, can be written as $y^2 = 4(c-a)(x-a)$ and $y^2 = (b^2/a^2)(x^2-a^2)$, respectively. Then use these expressions for $y^2$ to show that the parabola is always "inside" the right branch of the hyperbola.

## Hint

For the parabola, $p$ is the distance from the vertex to the focus. For the hyperbola, use $a^2 + b^2 = c^2$ with the given vertex and focus.

## Solution

**Parabola.** The vertex is $(a,0)$ and the focus is $(c,0)$, so the axis is horizontal and

$$p = c - a > 0.$$

The standard form $y^2 = 4p(x-a)$ becomes

$$y^2 = 4(c-a)(x-a).$$

**Hyperbola.** A hyperbola with vertex $(a,0)$ and focus $(c,0)$ has center $(0,0)$, transverse semi-axis $A = a$ and focal distance $c$. From $A^2 + B^2 = c^2$ we get $B^2 = c^2 - a^2 = b^2$. Hence

$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad y^2 = \frac{b^2}{a^2}(x^2 - a^2).$$

**The parabola is inside the right branch.** For $x > a$ compare the two expressions for $y^2$.

$$\frac{b^2}{a^2}(x^2 - a^2) - 4(c-a)(x-a) = (c-a)(x-a)\left[\frac{(c+a)(x+a)}{a^2} - 4\right]$$

Because $c > a$ and $x > a$,

$$\frac{(c+a)(x+a)}{a^2} > \frac{(2a)(2a)}{a^2} = 4,$$

so the bracket is positive. Hence for every $x > a$ the hyperbola satisfies $y^2 > 4(c-a)(x-a)$, that is, its points lie farther from the $x$-axis than the points of the parabola. Both curves pass through $(a,0)$, so the parabola lies between the two branches of the hyperbola, inside the right branch.
