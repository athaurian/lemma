---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q094"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 2
question_label: "10.7 Exercise 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q094.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, sketch the graph of the given equation and find the area of the region bounded by it.

2. $r = 2a\cos\theta$, $a > 0$

## Hint

The graph is a circle. Integrate over $-\pi/2 \le \theta \le \pi/2$.

## Solution

$r = 2a\cos\theta$ is the circle $x^2 + y^2 = 2ax$, with center $(a, 0)$ and radius $a$, traced once as $\theta$ runs from $-\pi/2$ to $\pi/2$. Its area is

$$A = \frac{1}{2}\int_{-\pi/2}^{\pi/2} 4a^2\cos^2\theta\,d\theta = 2a^2\cdot\frac{\pi}{2} = \pi a^2.$$