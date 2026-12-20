---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 74
question_label: "10.2 Exercise 74"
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

Show that a line through a focus of a hyperbola and perpendicular to an asymptote intersects that asymptote on the directrix nearest the focus.

## Hint

Work with the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and its right focus $F(c,0)$. The relevant asymptote is $y = \frac{b}{a}x$ and the directrix is $x = \frac{a^2}{c}$.

## Solution

Let the hyperbola be $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with $c^2 = a^2 + b^2$. The focus nearest the right directrix is $F(c, 0)$, and the directrix is $x = \frac{a^2}{c}$.

Take the asymptote $y = \frac{b}{a}x$, whose slope is $\frac{b}{a}$. The line through $F$ perpendicular to it has slope $-\frac{a}{b}$:

$$y = -\frac{a}{b}(x - c).$$

Intersect with $y = \frac{b}{a}x$:

$$\frac{b}{a}x = -\frac{a}{b}(x - c) \implies x\left(\frac{b}{a} + \frac{a}{b}\right) = \frac{ac}{b} \implies x\cdot\frac{a^2 + b^2}{ab} = \frac{ac}{b}.$$

Since $a^2 + b^2 = c^2$,

$$x\cdot\frac{c^2}{ab} = \frac{ac}{b} \implies x = \frac{a^2}{c}.$$

The intersection has $x = \frac{a^2}{c}$, which is exactly the directrix. The same computation with the other asymptote and the other focus gives $x = -\frac{a^2}{c}$.
