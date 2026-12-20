---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q464"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps105"
question_number: 3
question_label: "10.5 Exercise 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q464.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

Plot the points whose polar coordinates are $(3, 2\pi)$, $(-2, \frac{1}{3}\pi)$, $(-2, -\frac{1}{4}\pi)$, $(-1, 1)$, $(1, -4\pi)$, $(\sqrt{3}, -\frac{7}{6}\pi)$, $(-2, \frac{1}{4}\pi)$, and $(-1, -\frac{1}{2}\pi)$.

## Hint

For negative $r$ the point lies opposite the direction of $\theta$: convert with $x = r\cos\theta$, $y = r\sin\theta$ and keep the sign of $r$.

## Solution

Using $x = r\cos\theta$ and $y = r\sin\theta$ with the sign of $r$ kept:
- $(3, 2\pi) \mapsto (3, 0)$
- $(-2, \frac{1}{3}\pi) \mapsto (-1, -\sqrt{3})$
- $(-2, -\frac{1}{4}\pi) \mapsto (-\sqrt{2}, \sqrt{2})$
- $(-1, 1) \mapsto (-\cos 1, -\sin 1) \approx (-0.54, -0.84)$
- $(1, -4\pi) \mapsto (1, 0)$
- $(\sqrt{3}, -\frac{7}{6}\pi) \mapsto (-\frac{3}{2}, \frac{\sqrt{3}}{2})$
- $(-2, \frac{1}{4}\pi) \mapsto (-\sqrt{2}, -\sqrt{2})$
- $(-1, -\frac{1}{2}\pi) \mapsto (0, 1)$

Plot each Cartesian position. Points with negative $r$ fall in the quadrant opposite to their angle.
