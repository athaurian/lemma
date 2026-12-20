---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q074"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 37
question_label: "10.6 Exercise 37"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q074.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, sketch the given curves and find their points of intersection.

37. $r = 6\sin\theta$, $r = \frac{6}{1 + 2\sin\theta}$

## Hint

Multiply the equation $6\sin\theta = 6/(1 + 2\sin\theta)$ by the denominator and factor.

## Solution

$6\sin\theta(1 + 2\sin\theta) = 6$ gives $2\sin^2\theta + \sin\theta - 1 = 0$, that is, $(2\sin\theta - 1)(\sin\theta + 1) = 0$.

- $\sin\theta = 1/2$ gives $r = 3$ at $\theta = \pi/6$ and $5\pi/6$, so $\left(3, \frac{\pi}{6}\right) = \left(\frac{3\sqrt{3}}{2}, \frac{3}{2}\right)$ and $\left(3, \frac{5\pi}{6}\right) = \left(-\frac{3\sqrt{3}}{2}, \frac{3}{2}\right)$.
- $\sin\theta = -1$ gives $r = -6$ at $\theta = 3\pi/2$, which is the point $(0, 6)$. At that angle the second curve gives $6/(1 - 2) = -6$ as well.

The pole is on the circle ($\theta = 0$) but not on the hyperbola ($r = 6/(1 + 2\sin\theta) \ne 0$), so it is not an intersection.