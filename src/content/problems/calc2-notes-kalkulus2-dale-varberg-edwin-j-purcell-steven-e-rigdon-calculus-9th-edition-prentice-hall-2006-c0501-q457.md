---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q457"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 67
question_label: "10.4 Exercise 67"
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

67. The parametric curve given by $x = \cos at$ and $y = \sin bt$ is known as a Lissajous figure. The $x$-coordinate oscillates $a$ times between $1$ and $-1$ as $t$ goes from $0$ to $2\pi$, while the $y$-coordinate oscillates $b$ times over the same $t$ interval. This behavior is repeated over every interval of length $2\pi$. The entire motion takes place in a unit square. Plot the following Lissajous figures for a range of $t$ that ensures that the resulting figure is a closed curve. In each case, count the number of times that the curve touches the horizontal and vertical borders of the unit square.
(a) $x = \sin t$, $y = \cos t$
(b) $x = \sin 3t$, $y = \cos 5t$
(c) $x = \cos 5t$, $y = \sin 15t$
(d) $x = \sin 2t$, $y = \cos 9t$

## Hint

The figure closes after $t = 2\pi$ because all frequencies are integers. A vertical border is touched when $x = \pm 1$, and $x = \sin at$ or $\cos at$ takes these values $2a$ times per period.

## Solution

The range $0 \le t \le 2\pi$ closes every figure, since each coordinate has an integer frequency and returns to its value at $t = 0$.

In one period, $x = \pm 1$ exactly $2a$ times (each of the $a$ oscillations hits $+1$ and $-1$ once), so the curve touches the vertical borders $2a$ times. Likewise it touches the horizontal borders $2b$ times.

(a) $x = \sin t$, $y = \cos t$: this is the unit circle. It touches each of the four sides once, so there are $2$ vertical and $2$ horizontal touches.

(b) $x = \sin 3t$, $y = \cos 5t$: vertical touches when $3t = \frac{\pi}{2} + k\pi$, that is $t = \frac{\pi}{6} + \frac{k\pi}{3}$, giving $6$ values in the period. Horizontal touches when $5t = k\pi$, that is $t = \frac{k\pi}{5}$, giving $10$ values. Counts: $6$ vertical, $10$ horizontal.

(c) $x = \cos 5t$, $y = \sin 15t$: vertical touches when $5t = k\pi$, giving $10$. Horizontal touches when $15t = \frac{\pi}{2} + k\pi$, giving $30$. Counts: $10$ vertical, $30$ horizontal.

(d) $x = \sin 2t$, $y = \cos 9t$: vertical touches when $2t = \frac{\pi}{2} + k\pi$, giving $4$. Horizontal touches when $9t = k\pi$, giving $18$. Counts: $4$ vertical, $18$ horizontal.
