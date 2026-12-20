---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q272
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q272.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$f(x) = \sin^2 2x \text{ on } [0, 2]$$

## Hint

$f'(x) = 2\sin 4x$; compare the values at critical points and at the endpoints.

## Solution

$$f'(x) = 4\sin 2x\cos 2x = 2\sin 4x.$$

On $[0, 2]$, $f' = 0$ when $4x = k\pi$, i.e. $x = 0, \tfrac{\pi}{4}, \tfrac{\pi}{2}$ are the critical points in the interval. (Since $\pi^2$... no: $x = \tfrac{3\pi}{4} \approx 2.36 > 2$ is outside.)

Because $0 \le \sin^2 2x \le 1$ always:

- $f(0) = 0$, $f(\tfrac{\pi}{4}) = \sin^2\tfrac{\pi}{2} = 1$, $f(\tfrac{\pi}{2}) = \sin^2 \pi = 0$, and $f(2) = \sin^2 4 \approx 0.573$.

Hence the global maximum is

$$\boxed{1 \text{ at } x = \frac{\pi}{4}}$$

and the global minimum is

$$\boxed{0 \text{ at } x = 0 \text{ and } x = \frac{\pi}{2}}.$$
