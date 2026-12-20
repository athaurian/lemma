---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q077"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 40
question_label: "10.6 Exercise 40"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

40. Let $a$ and $b$ be fixed positive numbers and suppose that $AP$ is part of the line that passes through $(0, 0)$, with $A$ on the line $x = a$ and $|AP| = b$. Find both the polar equation and the rectangular equation for the set of points $P$ (called a conchoid) and sketch its graph.

## Hint

If the line $OP$ makes angle $\theta$ with the $x$-axis, then $A$ has polar distance $a\sec\theta$. $P$ lies on the same line at distance $b$ from $A$, on either side.

## Solution

Let the line through $O$ and $P$ make angle $\theta$ with the positive $x$-axis. Its intersection with $x = a$ is $A = (a\sec\theta, \theta)$. Since $|AP| = b$ and $P$ is on the same line,

$$r = a\sec\theta \pm b.$$

These are the two branches of the conchoid. For the rectangular equation, write $r\cos\theta = x$ and $\cos\theta = x/r = x/\sqrt{x^2 + y^2}$. From $r \mp b = a\sec\theta$,

$$x \mp \frac{bx}{\sqrt{x^2+y^2}} = a, \qquad \text{so} \qquad (x - a)^2(x^2 + y^2) = b^2x^2.$$

Sketch: the line $x = a$ is a vertical asymptote. When $b > a$ the curve has an inner loop crossing the pole, when $b = a$ it has a cusp at the pole, and when $b < a$ it has no loop. The outer branches approach $x = a$ from both sides and extend to infinity along the $x$-axis.