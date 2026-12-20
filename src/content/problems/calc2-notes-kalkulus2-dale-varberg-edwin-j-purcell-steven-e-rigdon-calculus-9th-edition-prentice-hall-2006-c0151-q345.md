---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q345
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q345.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

The earth's position in the solar system at time $t$ can be described approximately by $P(93\cos(2\pi t), 93\sin(2\pi t))$, where the sun is at the origin and distances are measured in millions of miles. Suppose that an asteroid has position $Q(60\cos[2\pi(1.51t - 1)], 120\sin[2\pi(1.51t - 1)])$. When, over the time period $[0,20]$ (i.e., over the next 20 years), does the asteroid come closest to the earth? How close does it come?

## Hint

Minimize the squared distance between the two parametric positions numerically on $[0,20]$.

## Solution

The squared distance between earth and asteroid is

$$D^{2}(t) = \left(60\cos[2\pi(1.51t - 1)] - 93\cos(2\pi t)\right)^{2} + \left(120\sin[2\pi(1.51t - 1)] - 93\sin(2\pi t)\right)^{2}.$$

Because the two bodies move with different periods, $D^{2}$ oscillates. Scanning $[0,20]$ for local minima and refining each one numerically (for example with Newton's method on $\frac{d}{dt}D^{2}$) gives the smallest value at

$$\boxed{t \approx 13.83\ \text{years}},$$

where

$$\boxed{D \approx 0.0476\ \text{million miles} \approx 47{,}600\ \text{miles}}.$$

The next closest approach is at $t \approx 11.67$ years, with $D \approx 1.81$ million miles, so the minimum at $t \approx 13.83$ is the global one on $[0,20]$.
