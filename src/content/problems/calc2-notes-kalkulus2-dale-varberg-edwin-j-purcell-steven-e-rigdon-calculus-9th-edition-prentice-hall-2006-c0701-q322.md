---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q322"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "14.2 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q322.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, find the work done by the force field $\mathbf{F}$ in moving a particle along the curve $C$.

$$\mathbf{F}(x,y) = (x+y)\mathbf{i} + (x-y)\mathbf{j}; \quad C \text{ is the quarter-ellipse, } x = a\cos t,\ y = b\sin t,\ 0 \le t \le \pi/2.$$

## Hint

Substitute $dx = -a\sin t\,dt$ and $dy = b\cos t\,dt$ and use $\cos^2 t - \sin^2 t = \cos 2t$.

## Solution

With $x = a\cos t$, $y = b\sin t$, $dx = -a\sin t\,dt$, $dy = b\cos t\,dt$,
$$W = \int_0^{\pi/2}\left[(a\cos t + b\sin t)(-a\sin t) + (a\cos t - b\sin t)(b\cos t)\right]dt.$$
Expanding,
$$W = \int_0^{\pi/2}\left[-(a^2+b^2)\sin t\cos t + ab(\cos^2 t - \sin^2 t)\right]dt.$$
The first term gives $-(a^2+b^2)\left[\frac{\sin^2 t}{2}\right]_0^{\pi/2} = -\frac{a^2+b^2}{2}$, and the second gives $ab\int_0^{\pi/2}\cos 2t\,dt = ab\left[\frac{\sin 2t}{2}\right]_0^{\pi/2} = 0$. Hence
$$W = -\frac{a^2+b^2}{2}.$$
