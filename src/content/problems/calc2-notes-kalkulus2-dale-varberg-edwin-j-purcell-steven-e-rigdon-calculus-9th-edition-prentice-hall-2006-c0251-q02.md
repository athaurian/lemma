---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 38
question_label: "4.3 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Perform the same analysis as you did in Problem 37 for the function $G(x) = \int_0^x f(t)\,dt$ given by Figure 11, where $f(t)$ oscillates about the line $y = 2$ for the interval $[0, 10]$.

## Hint

Again $G' = f$ and $G'' = f'$: zeros of $f$ locate the extrema of $G$, and the sign of $f$ decides whether $G$ rises or falls.

## Solution

As in Problem 37, $G'(x) = f(x)$ and $G''(x) = f'(x)$.

**(a)** The local extrema of $G$ occur at the zeros of $f$: a local maximum where $f$ changes from $+$ to $-$, a local minimum where it changes from $-$ to $+$. In Figure 11 these alternate, starting just after $t = 1$ with a maximum (the graph of $f$ is positive at $t = 0$).

**(b)** $G$ accumulates the signed area under $f$. The first positive lobe of Figure 11 is large (peak about 20) and every later oscillation again contributes about $2 \times$ period of net area, since $f$ oscillates about $y = 2$. Hence $G$ keeps rising overall, and the absolute minimum is $G(0) = 0$ while the absolute maximum is at the right endpoint $x = 10$.

**(c)** $G$ is concave down where $f$ is decreasing, that is on the descending stretches of Figure 11 (from each peak of $f$ to the following trough).

**(d)** The sketch starts at the origin with a steep positive slope, reaches a first high local maximum, dips only slightly (the negative lobe is small), and then climbs again in ever shallower steps, with inflections where $f$ has its peaks and troughs.
