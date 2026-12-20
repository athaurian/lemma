---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q328
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q328.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A weight connected to a spring moves along the $x$-axis so that its $x$-coordinate at time $t$ is

$$x = \sin 2t + \sqrt{3}\cos 2t.$$

What is the farthest that the weight gets from the origin?

## Hint

Combine the two terms into a single sine: $\sin 2t + \sqrt{3}\cos 2t = 2\sin\left(2t + \frac{\pi}{3}\right)$.

## Solution

Write

$$x(t) = \sin 2t + \sqrt{3}\cos 2t = 2\left(\frac{1}{2}\sin 2t + \frac{\sqrt{3}}{2}\cos 2t\right) = 2\sin\left(2t + \frac{\pi}{3}\right).$$

Since $-1 \le \sin\left(2t + \frac{\pi}{3}\right) \le 1$, the distance from the origin $|x|$ is at most 2, and it reaches 2 whenever $2t + \frac{\pi}{3} = \frac{\pi}{2} + k\pi$. Therefore the farthest distance is

$$\boxed{2}.$$
