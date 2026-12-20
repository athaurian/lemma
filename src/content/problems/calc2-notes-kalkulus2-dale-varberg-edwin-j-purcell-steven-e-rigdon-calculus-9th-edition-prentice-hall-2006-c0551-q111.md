---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q111"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 19
question_label: "10.7 Exercise 19"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q111.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

19. Sketch the region that is outside the circle $r = 2$ and inside the lemniscate $r^2 = 8\cos 2\theta$, and find its area.

## Hint

The curves meet where $8\cos 2\theta = 4$, that is, $\cos 2\theta = 1/2$ and $\theta = \pm\pi/6$.

## Solution

The lemniscate has loops along the $x$-axis and the circle has radius $2$. Both are symmetric about both axes, and inside the loop the lemniscate exceeds the circle for $|\theta| < \pi/6$. Taking twice the upper half,

$$A = 2\cdot\frac{1}{2}\int_0^{\pi/6}(8\cos 2\theta - 4)\,d\theta = \Big[4\sin 2\theta - 4\theta\Big]_0^{\pi/6} = 2\sqrt3 - \frac{2\pi}{3} \approx 1.370.$$