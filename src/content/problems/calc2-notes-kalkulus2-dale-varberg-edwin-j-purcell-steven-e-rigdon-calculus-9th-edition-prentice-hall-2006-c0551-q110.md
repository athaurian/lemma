---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 18
question_label: "10.7 Exercise 18"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

18. Sketch the region that is inside the circle $r = 3\sin\theta$ and outside the cardioid $r = 1 + \sin\theta$, and find its area.

## Hint

The curves meet where $3\sin\theta = 1 + \sin\theta$, that is, at $\theta = \pi/6$ and $5\pi/6$.

## Solution

The circle is centered at $(0, 3/2)$ with radius $3/2$, and the cardioid has cusp at the pole pointing down. They intersect where $\sin\theta = 1/2$, at $\theta = \pi/6$ and $5\pi/6$, and the circle is the outer curve between those angles. Hence

$$A = \frac{1}{2}\int_{\pi/6}^{5\pi/6}\left(9\sin^2\theta - (1 + \sin\theta)^2\right)d\theta = \frac{1}{2}\int_{\pi/6}^{5\pi/6}(8\sin^2\theta - 2\sin\theta - 1)\,d\theta.$$

With $8\sin^2\theta = 4 - 4\cos 2\theta$ the antiderivative is $3\theta - 2\sin 2\theta + 2\cos\theta$, so

$$A = \frac{1}{2}\left[\left(\frac{5\pi}{2}\right) - \left(\frac{\pi}{2}\right)\right] = \pi.$$