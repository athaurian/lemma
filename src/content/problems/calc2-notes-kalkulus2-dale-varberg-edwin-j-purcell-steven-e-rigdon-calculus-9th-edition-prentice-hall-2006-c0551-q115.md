---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 23
question_label: "10.7 Exercise 23"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q115.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

23. Find the slope of the tangent line to each of the following curves at $\theta = \pi/3$.

(a) $r = 2\cos\theta$ (b) $r = 1 + \sin\theta$ (c) $r = \sin 2\theta$ (d) $r = 4 - 3\cos\theta$

## Hint

Use $\dfrac{dy}{dx} = \dfrac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}$.

## Solution

With $r = f(\theta)$,

$$\frac{dy}{dx} = \frac{f'(\theta)\sin\theta + f(\theta)\cos\theta}{f'(\theta)\cos\theta - f(\theta)\sin\theta}.$$

At $\theta = \pi/3$, where $\cos\theta = 1/2$ and $\sin\theta = \sqrt3/2$:

(a) $f = 2\cos\theta$, $f' = -2\sin\theta$: $\dfrac{dy}{dx} = \dfrac{-\sqrt3\cdot\frac{\sqrt3}{2} + 1\cdot\frac12}{-\sqrt3\cdot\frac12 - 1\cdot\frac{\sqrt3}{2}} = \dfrac{-1}{-\sqrt3} = \dfrac{\sqrt3}{3}$.

(b) $f = 1 + \sin\theta$, $f' = \cos\theta$: $\dfrac{dy}{dx} = \dfrac{\frac12\cdot\frac{\sqrt3}{2} + \left(1 + \frac{\sqrt3}{2}\right)\frac12}{\frac12\cdot\frac12 - \left(1 + \frac{\sqrt3}{2}\right)\frac{\sqrt3}{2}} = \dfrac{\frac12 + \frac{\sqrt3}{2}}{-\frac12 - \frac{\sqrt3}{2}} = -1$.

(c) $f = \sin 2\theta$, $f' = 2\cos 2\theta$: at $\pi/3$, $f = \sqrt3/2$ and $f' = -1$, so $\dfrac{dy}{dx} = \dfrac{-\frac{\sqrt3}{2} + \frac{\sqrt3}{4}}{-\frac12 - \frac34} = \dfrac{-\frac{\sqrt3}{4}}{-\frac54} = \dfrac{\sqrt3}{5}$.

(d) $f = 4 - 3\cos\theta$, $f' = 3\sin\theta$: at $\pi/3$, $f = 5/2$ and $f' = 3\sqrt3/2$, so $\dfrac{dy}{dx} = \dfrac{\frac94 + \frac54}{-\frac{\sqrt3}{2}} = -\dfrac{7}{\sqrt3} = -\dfrac{7\sqrt3}{3}$.