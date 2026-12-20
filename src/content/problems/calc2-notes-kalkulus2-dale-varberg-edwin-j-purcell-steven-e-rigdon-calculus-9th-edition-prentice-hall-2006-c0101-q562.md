---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q562
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 62
question_label: '62'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q562.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Find the equation of the tangent line to the graph of $y = 1 + x\sin 3x$ at $\left(\dfrac{\pi}{3}, 1\right)$. Where does this line cross the x-axis?

## Hint

Compute $y'$ with the Product Rule, evaluate it at $x = \pi/3$, then set $y = 0$ in the tangent line.

## Solution

By the Product Rule,

$$y' = \sin 3x + x \cdot 3\cos 3x.$$

At $x = \dfrac{\pi}{3}$: $\sin \pi = 0$ and $\cos \pi = -1$, so

$$y'\left(\frac{\pi}{3}\right) = 0 + \frac{\pi}{3} \cdot 3(-1) = -\pi.$$

The tangent line through $\left(\dfrac{\pi}{3}, 1\right)$ is

$$y - 1 = -\pi\left(x - \frac{\pi}{3}\right).$$

Setting $y = 0$:

$$-1 = -\pi\left(x - \frac{\pi}{3}\right) \implies x - \frac{\pi}{3} = \frac{1}{\pi} \implies x = \frac{\pi}{3} + \frac{1}{\pi}.$$

Therefore the tangent line is $y = 1 - \pi\left(x - \dfrac{\pi}{3}\right)$ and it crosses the x-axis at $x = \dfrac{\pi}{3} + \dfrac{1}{\pi} \approx 1.365$.
