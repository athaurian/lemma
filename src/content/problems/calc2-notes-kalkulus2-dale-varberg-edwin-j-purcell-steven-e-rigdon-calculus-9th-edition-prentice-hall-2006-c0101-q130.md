---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q130
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q130.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 108 / book p. 99)"
has_diagram: false
---

## Problem

The radius of a spherical balloon is increasing at the rate of 0.25 inch per second. If the radius is 0 at time $t = 0$, find the rate of change in the volume at time $t = 3$.

## Hint

Write $r = 0.25t$ and $V = \frac{4}{3}\pi r^3$, then differentiate $V$ with respect to $t$ from the limit definition and evaluate at $t = 3$.

## Solution

The radius after $t$ seconds is $r = 0.25t$ inches, so the volume is
$$V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi (0.25t)^3 = \frac{\pi}{48}t^3.$$
The rate of change of the volume is
$$\lim_{h \to 0} \frac{\frac{\pi}{48}(t + h)^3 - \frac{\pi}{48}t^3}{h} = \lim_{h \to 0} \frac{\pi}{48}\left(3t^2 + 3th + h^2\right) = \frac{\pi}{16}t^2.$$
At $t = 3$ seconds, with $r = 0.75$ inches, this is
$$\frac{9\pi}{16} \approx 1.77$$
cubic inches per second.
