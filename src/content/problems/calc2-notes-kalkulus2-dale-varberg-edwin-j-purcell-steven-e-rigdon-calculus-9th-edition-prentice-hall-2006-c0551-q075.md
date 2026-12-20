---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q075"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 38
question_label: "10.6 Exercise 38"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q075.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-38, sketch the given curves and find their points of intersection.

38. $r^2 = 4\cos 2\theta$, $r = 2\sqrt{2}\sin\theta$

## Hint

Square the second equation and substitute it into the first.

## Solution

Squaring $r = 2\sqrt{2}\sin\theta$ gives $r^2 = 8\sin^2\theta$, so

$$8\sin^2\theta = 4\cos 2\theta = 4(1 - 2\sin^2\theta),$$

hence $16\sin^2\theta = 4$ and $\sin\theta = \pm 1/2$.

- $\sin\theta = 1/2$ gives $r = \sqrt{2}$ at $\theta = \pi/6$ and $5\pi/6$.
- $\sin\theta = -1/2$ gives $r = -\sqrt{2}$ at $\theta = 7\pi/6$ and $11\pi/6$, which describe the same two points as above.

Both curves also pass through the pole (\(r^2 = 4\cos2\theta = 0\) at $\theta = \pi/4$, and $r = 2\sqrt{2}\sin\theta = 0$ at $\theta = 0$). The intersections are the pole, $(\sqrt{2}, \pi/6)$, and $(\sqrt{2}, 5\pi/6)$.