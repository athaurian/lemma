---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q413
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q413.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

[CAS] In Problems 43-47, the graph of $y = f(x)$ depends on a parameter $c$. Using a CAS, investigate how the extremum and inflection points depend on the value of $c$. Identify the values of $c$ at which the basic shape of the curve changes.

$$f(x) = c + \sin(cx)$$

## Hint

The graph is a sine wave of amplitude 1 shifted vertically by $c$ and compressed horizontally by a factor $|c|$. The only degenerate case is $c = 0$.

## Solution

For $c = 0$: $f(x) = 0$ is constant.

For $c \ne 0$, $f$ is a sine wave: period $\frac{2\pi}{|c|}$, amplitude $1$, vertically centered at $y = c$, so its range is $[c-1, c+1]$.

$$f'(x) = c\cos(cx), \qquad f''(x) = -c^2\sin(cx).$$
$f' = 0$ when $cx = \frac{\pi}{2} + k\pi$, i.e. $x = \frac{\pi/2 + k\pi}{c}$, and $f''$ has opposite sign to $\sin(cx)$: these are alternating maxima and minima,
$$f\left(\frac{\pi/2 + 2k\pi}{c}\right) = c + 1, \qquad f\left(\frac{-\pi/2 + 2k\pi}{c}\right) = c - 1.$$
$f'' = 0$ when $cx = k\pi$, i.e. $x = \frac{k\pi}{c}$, where $f = c$: these are the inflection points.

$$\boxed{\text{shape changes only at } c = 0; \text{ for } c \ne 0 \text{ a sine wave with period } \tfrac{2\pi}{|c|}, \text{ maxima } c+1, \text{ minima } c-1, \text{ inflections at } x = \tfrac{k\pi}{c}}$$
