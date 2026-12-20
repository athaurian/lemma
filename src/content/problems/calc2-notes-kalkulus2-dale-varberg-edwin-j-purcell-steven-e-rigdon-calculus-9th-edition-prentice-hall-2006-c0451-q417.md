---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q417"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 44
question_label: "9.5 Exercise 44"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 488)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the graph of $y = x \sin\frac{\pi}{x}$ on $(0, 1]$ has infinite length.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

The arc length is $\int_0^1 \sqrt{1 + (y')^2}\, dx$, and $\sqrt{1 + (y')^2} \ge |y'|$. Now
$$y' = \sin\frac{\pi}{x} - \frac{\pi}{x}\cos\frac{\pi}{x},$$
so $|y'| \ge \frac{\pi}{x}\left|\cos\frac{\pi}{x}\right| - 1$. Hence
$$\int_0^1 |y'|\, dx \ge \int_0^1 \left(\frac{\pi}{x}\left|\cos\frac{\pi}{x}\right| - 1\right) dx.$$
With $u = \pi/x$, $dx = -\pi u^{-2} du$, the first part is
$$\int_{\pi}^{\infty} \frac{\pi |\cos u|}{u}du,$$
which diverges, since on each period $[k\pi, (k+1)\pi]$ it is at least $\frac{1}{(k+1)\pi}\int_0^{\pi}|\cos u|\,du = \frac{2}{(k+1)\pi}$ and $\sum \frac{1}{k}$ diverges. The $-1$ contributes only $1$. Therefore the length integral diverges: the graph has infinite length.
