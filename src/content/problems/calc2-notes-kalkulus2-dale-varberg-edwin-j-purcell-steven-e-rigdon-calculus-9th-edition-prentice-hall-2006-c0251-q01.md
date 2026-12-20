---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 37
question_label: "4.3 Exercise 37"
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

Consider the function $G(x) = \int_0^x f(t)\,dt$, where $f(t)$ oscillates about the line $y = 2$ over the $x$-region $[0, 10]$ and is given by Figure 10.

(a) At what values of $x$ over this region do the local maxima and minima of $G(x)$ occur?

(b) Where does $G(x)$ attain its absolute maximum and absolute minimum?

(c) On what intervals is $G(x)$ concave down?

(d) Sketch a graph of $G(x)$.

## Hint

The First Fundamental Theorem gives $G'(x) = f(x)$, so the zeros and sign of $f$ control the extrema of $G$, and $G'' = f'$ controls its concavity.

## Solution

By the First Fundamental Theorem, $G'(x) = f(x)$ and $G''(x) = f'(x)$.

**(a)** $G$ is stationary exactly where $f$ crosses the $t$-axis. Where $f$ changes from $+$ to $-$ (the first crossing, since $f > 0$ near $t = 0$), $G'$ changes from $+$ to $-$, a local maximum. Where $f$ changes from $-$ to $+$, $G$ has a local minimum. Reading Figure 10, the crossings alternate downward and upward, so the extrema of $G$ alternate maximum, minimum, maximum, ... at those crossings.

**(b)** $G$ increases where $f > 0$ and decreases where $f < 0$. Because $f$ oscillates about $y = 2$, each complete oscillation adds a net positive area, so the successive local maxima and the successive local minima of $G$ both drift upward. Comparing the accumulated areas in Figure 10, the absolute minimum is $G(0) = 0$ (every later dip stays above it) and the absolute maximum occurs at the last local maximum, near $x = 9$ (the final descent to $x = 10$ lowers $G$ again).

**(c)** $G$ is concave down exactly where $G'' = f' < 0$, that is on every descending stretch of Figure 10, from each peak of $f$ to the following trough.

**(d)** The sketch starts at the origin with positive slope, rises to a local maximum at the first zero of $f$, falls to a local minimum at the second zero, and repeats with growing amplitude in the slopes. The curve is steepest at the peaks and troughs of $f$, and its overall trend is upward because each oscillation contributes positive net area.
