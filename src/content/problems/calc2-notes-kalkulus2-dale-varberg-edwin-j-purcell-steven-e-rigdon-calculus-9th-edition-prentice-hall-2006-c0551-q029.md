---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps105"
question_number: 37
question_label: "10.5 Exercise 37"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

37. Show that the polar equation of the circle with center $(c, \alpha)$ and radius $a$ is $r^2 + c^2 - 2rc\cos(\theta - \alpha) = a^2$.

## Hint

Write the center in Cartesian coordinates as $(c\cos\alpha, c\sin\alpha)$ and use the distance formula.

## Solution

In Cartesian coordinates the center is $(c\cos\alpha,\, c\sin\alpha)$, so the circle is

$$(x - c\cos\alpha)^2 + (y - c\sin\alpha)^2 = a^2.$$

Expanding,

$$x^2 + y^2 - 2c(x\cos\alpha + y\sin\alpha) + c^2 = a^2.$$

Substituting $x^2 + y^2 = r^2$ and $x\cos\alpha + y\sin\alpha = r\cos\theta\cos\alpha + r\sin\theta\sin\alpha = r\cos(\theta - \alpha)$ gives

$$r^2 + c^2 - 2rc\cos(\theta - \alpha) = a^2.$$