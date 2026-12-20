---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q458"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 68
question_label: "10.4 Exercise 68"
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

68. Plot the Lissajous figure defined by $x = \cos 2t$, $y = \sin 7t$, $0 \le t \le 2\pi$. Explain why this is a closed curve even though its graph does not look closed.

## Hint

Check the endpoint values at $t = 0$ and $t = 2\pi$. Also examine the direction of the curve just before and just after those endpoints.

## Solution

The curve is closed because the point at $t = 2\pi$ equals the point at $t = 0$:
$$(\cos 4\pi, \sin 14\pi) = (1, 0) = (\cos 0, \sin 0).$$
The parametrization is $2\pi$-periodic, so the path starts and ends at the same place and the figure closes up.

It does not look closed because the two ends meet at the corner of the square $(1, 0)$ with a vertical tangent, where the curve arrives from below and leaves upward, so the join looks like a sharp tip rather than a smooth loop. In addition, the frequencies $2$ and $7$ are relatively prime, so the curve wanders through the square as a dense web of crossings, which makes the closure at a single corner hard to see.
