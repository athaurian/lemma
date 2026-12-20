---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q383"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 62
question_label: "10.3 Exercise 62"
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

Recall that $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ transforms to $au^2 + buv + cv^2 + du + ev + f = 0$ under a rotation of axes. Find formulas for $a$ and $c$, and show that $a + c = A + C$.

## Hint

Substitute $x = u\cos\theta - v\sin\theta$ and $y = u\sin\theta + v\cos\theta$ and collect the coefficients of $u^2$ and $v^2$.

## Solution

With

$$x = u\cos\theta - v\sin\theta, \qquad y = u\sin\theta + v\cos\theta,$$

the quadratic terms are

$$x^2 = u^2\cos^2\theta - 2uv\sin\theta\cos\theta + v^2\sin^2\theta,$$

$$xy = u^2\sin\theta\cos\theta + uv(\cos^2\theta - \sin^2\theta) - v^2\sin\theta\cos\theta,$$

$$y^2 = u^2\sin^2\theta + 2uv\sin\theta\cos\theta + v^2\cos^2\theta.$$

Collecting the coefficient of $u^2$ and of $v^2$ gives

$$a = A\cos^2\theta + B\sin\theta\cos\theta + C\sin^2\theta,$$

$$c = A\sin^2\theta - B\sin\theta\cos\theta + C\cos^2\theta.$$

Adding the two formulas, the terms in $B$ cancel and $\cos^2\theta + \sin^2\theta = 1$, so

$$a + c = A + C.$$
