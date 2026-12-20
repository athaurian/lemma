---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 22
question_label: "10.7 Exercise 22"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q114.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

22. Sketch the region in the second quadrant that is inside the cardioid $r = 2 + 2\sin\theta$ and outside the cardioid $r = 2 + 2\cos\theta$, and find its area.

## Hint

In the second quadrant $\sin\theta \ge \cos\theta$, so the first cardioid is the outer one throughout.

## Solution

For $\pi/2 \le \theta \le \pi$ we have $\sin\theta \ge \cos\theta$, so $2 + 2\sin\theta \ge 2 + 2\cos\theta$ and the region between them fills the whole second quadrant between the curves:

$$A = \frac{1}{2}\int_{\pi/2}^{\pi}\left[(2 + 2\sin\theta)^2 - (2 + 2\cos\theta)^2\right]d\theta.$$

The integrand is $4(2 + \cos\theta + \sin\theta)(\sin\theta - \cos\theta)$. With $u = \cos\theta + \sin\theta$, $du = (\cos\theta - \sin\theta)d\theta$,

$$A = -2\int_1^{-1}(2 + u)\,du = 2\int_{-1}^{1}(2 + u)\,du = 2\cdot 4 = 8.$$