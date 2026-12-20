---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 39
question_label: "Sample Test 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of a function $F$ that has all the following properties:

(a) $F$ is everywhere continuous;

(b) $F$ has period $\pi$;

(c) $0 \le F(x) \le 2$, $F(0) = 0$, $F\left(\frac{\pi}{2}\right) = 2$;

(d) $F'(x) > 0$ for $0 < x < \frac{\pi}{2}$, $F'(x) < 0$ for $\frac{\pi}{2} < x < \pi$;

(e) $F''(x) < 0$ for $0 < x < \pi$.

## Hint

On $[0,\pi]$ the graph is an arch: rising concave-down to $(\pi/2, 2)$, then falling concave-down to $(\pi, 0)$; repeat with period $\pi$.

## Solution

On $[0,\pi]$ the conditions describe a single arch: $F$ starts at $(0,0)$, rises with positive slope to the maximum $(\pi/2, 2)$, then decreases to $(\pi, 0)$, staying concave down the whole time. By periodicity the same arch repeats on $[\pi, 2\pi]$, $[2\pi,3\pi]$, and so on, and (by the period) also on $[-\pi, 0]$.

One explicit example is
$$F(x) = 2 - \frac{8}{\pi^2}\left(x - \frac{\pi}{2}\right)^2 \quad \text{on } [0,\pi],$$
extended with period $\pi$. It satisfies $F(0) = F(\pi) = 0$, $F(\pi/2) = 2$, $F''(x) = -\frac{16}{\pi^2} < 0$, and $F'(x) = -\frac{16}{\pi^2}\left(x-\frac{\pi}{2}\right)$, which is positive for $x < \pi/2$ and negative for $x > \pi/2$.

Sketch: a row of parabolic arches of height 2 and width $\pi$, touching the $x$-axis at $x = k\pi$.
