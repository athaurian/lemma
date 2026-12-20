---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q461"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 71
question_label: "10.4 Exercise 71"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

71. Plot the following parametric curves. Describe in words how the point moves around the curve in each case.
(a) $x = \cos(t^2 - t)$, $y = \sin(t^2 - t)$
(b) $x = \cos(2t^2 + 3t + 1)$, $y = \sin(2t^2 + 3t + 1)$
(c) $x = \cos(-2\ln t)$, $y = \sin(-2\ln t)$
(d) $x = \cos(\sin t)$, $y = \sin(\sin t)$

## Hint

In every case the point is $(\cos u, \sin u)$ for some angle $u(t)$, so it moves on the unit circle. Study $du/dt$ to find where the motion reverses, speeds up, or slows down.

## Solution

Each curve has the form $(\cos u, \sin u)$, so the point always moves on the unit circle $x^2 + y^2 = 1$. What differs is the angle $u(t)$.

(a) $u = t^2 - t$, so $u' = 2t - 1$. The point moves clockwise for $t < \frac{1}{2}$ and counterclockwise for $t > \frac{1}{2}$, reversing direction at $t = \frac{1}{2}$. Its angular speed $|2t - 1|$ grows without bound as $|t|$ grows, so it runs around the circle faster and faster, without ever stopping again.

(b) $u = 2t^2 + 3t + 1$, so $u' = 4t + 3$. This is the same behavior shifted: the point reverses direction at $t = -\frac{3}{4}$ and then speeds up, winding around the circle counterclockwise ever faster.

(c) $u = -2\ln t$ for $t > 0$, so $u' = -\frac{2}{t} < 0$: the point moves clockwise forever and never reverses. Its angular speed $\frac{2}{t}$ decreases to $0$ as $t \to \infty$, so the motion slows down, and it becomes arbitrarily fast as $t \to 0^+$.

(d) $u = \sin t$, so $u' = \cos t$. The angle stays in $[-1, 1]$: the point oscillates back and forth along the arc of the circle between the angles $-1$ and $1$ radian. It reverses at $t = \frac{\pi}{2} + k\pi$, where $\cos t = 0$, and the motion repeats with period $2\pi$.
