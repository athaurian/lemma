---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 60
question_label: "10.2 Exercise 60"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the point of contact of any tangent line to a hyperbola is midway between the points in which the tangent intersects the asymptotes.

## Hint

Write the hyperbola as $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, take $P(x_0,y_0)$ on it, and intersect the tangent $\frac{x x_0}{a^2} - \frac{y y_0}{b^2} = 1$ with $y = \pm\frac{b}{a}x$.

## Solution

Let $P(x_0, y_0)$ be a point of the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, so

$$\frac{x_0^2}{a^2} - \frac{y_0^2}{b^2} = 1, \qquad \text{that is, } b^2x_0^2 - a^2y_0^2 = a^2b^2.$$

The tangent at $P$ is

$$\frac{x x_0}{a^2} - \frac{y y_0}{b^2} = 1.$$

The asymptotes are $y = \frac{b}{a}x$ and $y = -\frac{b}{a}x$. For the first, substitute $y = \frac{b}{a}x$:

$$x\left(\frac{x_0}{a^2} - \frac{y_0}{ab}\right) = 1 \implies x_A = \frac{a^2b}{b x_0 - a y_0}, \qquad y_A = \frac{b}{a}x_A.$$

For the second, substitute $y = -\frac{b}{a}x$:

$$x\left(\frac{x_0}{a^2} + \frac{y_0}{ab}\right) = 1 \implies x_B = \frac{a^2b}{b x_0 + a y_0}, \qquad y_B = -\frac{b}{a}x_B.$$

The midpoint $M$ of $A$ and $B$ has

$$x_M = \frac{x_A + x_B}{2} = \frac{a^2b}{2}\left(\frac{1}{b x_0 - a y_0} + \frac{1}{b x_0 + a y_0}\right) = \frac{a^2b \cdot 2b x_0}{2(b^2x_0^2 - a^2y_0^2)} = \frac{a^2b^2x_0}{a^2b^2} = x_0,$$

and

$$y_M = \frac{y_A + y_B}{2} = \frac{b}{a}\cdot\frac{x_A - x_B}{2} = \frac{b}{a}\cdot\frac{a^3b\, y_0}{b^2x_0^2 - a^2y_0^2} = \frac{b}{a}\cdot\frac{a y_0}{b} = y_0.$$

Both coordinates equal those of $P$, so $P$ is the midpoint of the segment that the tangent cuts off between the asymptotes.
