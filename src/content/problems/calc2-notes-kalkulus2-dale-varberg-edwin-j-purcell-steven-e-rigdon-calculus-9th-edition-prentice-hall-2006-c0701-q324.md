---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "14.2 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q324.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-24, find the work done by the force field $\mathbf{F}$ in moving a particle along the curve $C$.

Same $\mathbf{F}$ as in Problem 22; $C$ is the curve $x = \sin(\pi t/2)$, $y = \sin(\pi t/2)$, $z = t$, $0 \le t \le 1$.

## Hint

Here $\mathbf{F} = (2x-y)\mathbf{i} + 2z\mathbf{j} + (y-z)\mathbf{k}$ with $x = y = \sin(\pi t/2)$. The first component simplifies to $\sin(\pi t/2)$.

## Solution

With $x = y = \sin(\pi t/2)$ and $z = t$, $dx = dy = \frac{\pi}{2}\cos(\pi t/2)\,dt$ and $dz = dt$. Writing $s = \sin(\pi t/2)$,
$$2x - y = s, \qquad 2z = 2t, \qquad y - z = s - t,$$
so
$$W = \int_0^1\left[\frac{\pi}{2}s\cos\frac{\pi t}{2} + 2t\cdot\frac{\pi}{2}\cos\frac{\pi t}{2} + (s-t)\right]dt.$$
Substitute $u = \pi t/2$, $dt = \frac{2}{\pi}du$, with $s = \sin u$:
$$\int_0^1 \frac{\pi}{2}s\cos\frac{\pi t}{2}\,dt = \int_0^{\pi/2}\sin u\cos u\,du = \frac{1}{2},$$
$$\int_0^1 \pi t\cos\frac{\pi t}{2}\,dt = \frac{4}{\pi}\int_0^{\pi/2} u\cos u\,du = \frac{4}{\pi}\left[u\sin u + \cos u\right]_0^{\pi/2} = 2 - \frac{4}{\pi},$$
$$\int_0^1 (s-t)\,dt = \frac{2}{\pi} - \frac{1}{2}.$$
Adding, $W = \frac{1}{2} + 2 - \frac{4}{\pi} + \frac{2}{\pi} - \frac{1}{2} = 2 - \frac{2}{\pi}$.
