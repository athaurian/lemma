---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 15
question_label: "10.7 Exercise 15"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

15. Sketch the three-leaved rose $r = 4\cos 3\theta$, and find the area of the total region enclosed by it.

## Hint

Each petal is traced twice over $[0, 2\pi]$. Integrate over $[0, \pi]$, which traces the rose once.

## Solution

The petals point in the directions $\theta = 0, 2\pi/3, 4\pi/3$ and have length $4$. Since $r(\theta + \pi) = -r(\theta)$, the interval $[0, \pi]$ traces the whole rose once, so

$$A = \frac{1}{2}\int_0^\pi 16\cos^2 3\theta\,d\theta = 8\cdot\frac{\pi}{2} = 4\pi.$$