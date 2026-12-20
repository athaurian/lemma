---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q301"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 57
question_label: "10.2 Exercise 57"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q301.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

The region bounded by the hyperbola

$$b^2x^2 - a^2y^2 = a^2b^2$$

and a vertical line through a focus is revolved about the $x$-axis. Find the volume of the resulting solid.

## Hint

Write the hyperbola as $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$. The focus is at $x = c = \sqrt{a^2 + b^2}$, and the region runs from the vertex $x = a$ to $x = c$ with $y^2 = b^2\left(\frac{x^2}{a^2} - 1\right)$.

## Solution

From $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$,

$$y^2 = b^2\left(\frac{x^2}{a^2} - 1\right).$$

The vertical line through the focus is $x = c$ with $c = \sqrt{a^2 + b^2}$, and the region between it and the right branch of the hyperbola starts at the vertex $x = a$. Revolving about the $x$-axis with disks:

$$V = \int_{a}^{c} \pi y^2\,dx = \pi b^2\int_{a}^{c}\left(\frac{x^2}{a^2} - 1\right)dx = \pi b^2\left[\frac{x^3}{3a^2} - x\right]_{a}^{c}.$$

The bracket evaluates as

$$\left[\frac{x^3}{3a^2} - x\right]_{a}^{c} = \frac{c^3 - a^3}{3a^2} - (c - a) = \frac{c^3 - 3a^2c + 2a^3}{3a^2} = \frac{(c-a)^2(c+2a)}{3a^2},$$

where the last step uses the factorization $c^3 - 3a^2c + 2a^3 = (c-a)^2(c+2a)$. Therefore

$$V = \frac{\pi b^2}{3a^2}(c - a)^2(c + 2a), \qquad c = \sqrt{a^2 + b^2}.$$
