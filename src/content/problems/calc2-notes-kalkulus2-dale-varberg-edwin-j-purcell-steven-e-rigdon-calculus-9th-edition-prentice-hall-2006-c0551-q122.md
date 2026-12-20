---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 30
question_label: "10.7 Exercise 30"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q122.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

30. Sketch the graph of the strophoid $r = \sec\theta - 2\cos\theta$, and find the area of its loop.

## Hint

The loop is traced between the two angles where $r = 0$, for $-\pi/4 \le \theta \le \pi/4$.

## Solution

$r = 0$ when $\sec\theta = 2\cos\theta$, that is, $\cos^2\theta = 1/2$ and $\theta = \pm\pi/4$. As $\theta$ runs from $-\pi/4$ to $\pi/4$, $r$ starts at $0$, reaches $-1$ at $\theta = 0$, and returns to $0$, tracing the loop that lies to the left of the pole. Its area is

$$A = \frac12\int_{-\pi/4}^{\pi/4}(\sec\theta - 2\cos\theta)^2\,d\theta = \frac12\int_{-\pi/4}^{\pi/4}(\sec^2\theta - 4 + 4\cos^2\theta)\,d\theta.$$

Since $\int\sec^2\theta = \tan\theta$, $\int 4\cos^2\theta = 2\theta + \sin 2\theta$,

$$A = \frac12\Big[\tan\theta - 2\theta + \sin 2\theta\Big]_{-\pi/4}^{\pi/4} = \frac12\left(2 - \frac{\pi}{2}\right) - \frac12\left(-2 + \frac{\pi}{2}\right) = 2 - \frac{\pi}{2} \approx 0.429.$$