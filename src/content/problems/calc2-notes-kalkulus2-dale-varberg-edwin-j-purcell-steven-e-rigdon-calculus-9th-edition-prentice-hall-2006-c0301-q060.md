---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q060"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a GC (graphing calculator) badge next to the number."
---

## Problem

Sketch the graphs of each of the following parametric equations.

(a) $x = 3\cos t$, $y = 3\sin t$, $0 \le t \le 2\pi$

(b) $x = 3\cos t$, $y = \sin t$, $0 \le t \le 2\pi$

(c) $x = t\cos t$, $y = t\sin t$, $0 \le t \le 6\pi$

(d) $x = \cos t$, $y = \sin 2t$, $0 \le t \le 2\pi$

(e) $x = \cos 3t$, $y = \sin 2t$, $0 \le t \le 2\pi$

(f) $x = \cos t$, $y = \sin \pi t$, $0 \le t \le 40$

## Hint

Eliminate $t$ where possible, and track the ranges of $x$ and $y$ over the given interval.

## Solution

(a) Since $x^2 + y^2 = 9$, the graph is the circle of radius 3 centered at the origin, traced once counterclockwise.

(b) Since $\frac{x^2}{9} + y^2 = \cos^2 t + \sin^2 t = 1$, the graph is the ellipse with horizontal semi-axis 3 and vertical semi-axis 1, traced once.

(c) Since $x^2 + y^2 = t^2$, the curve is the Archimedean spiral $r = t$ in polar coordinates. It starts at the origin and winds outward counterclockwise for three full turns, ending at $(6\pi, 0)$ with radius $6\pi$.

(d) Here $y = \sin 2t = 2\sin t\cos t$, so $y = \pm 2x\sqrt{1-x^2}$ with $x = \cos t$. The graph is a horizontal figure-eight with two loops meeting at the origin, each loop spanning $0 \le |x| \le 1$ and $-1 \le y \le 1$.

(e) The graph is the Lissajous curve with $x$ oscillating three times as fast as $y$ (a 3:2 pattern). It passes through the square $-1 \le x \le 1$, $-1 \le y \le 1$, with three lobes across the top and three across the bottom, mirror-symmetric about both axes.

(f) The $x$ coordinate has period $2\pi$ while $y = \sin\pi t$ has period $2$. Since $\pi$ is irrational, the two periods are incommensurable and the curve never exactly closes. Over $0 \le t \le 40$ it winds through the whole square $-1 \le x \le 1$, $-1 \le y \le 1$ many times, so the sketch is a dense mesh filling the square.
