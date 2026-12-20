---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q226
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Sketch the graph of a continuous function $f$ on $[0, 6]$ that satisfies all the stated conditions.

$$f(0) = 3; \quad f(2) = 2; \quad f(6) = 0; \quad f'(x) < 0 \text{ on } (0,2) \cup (2,6); \quad f'(2) = 0; \quad f''(x) < 0 \text{ on } (0,1) \cup (2,6); \quad f''(x) > 0 \text{ on } (1,2)$$

## Hint

$f$ is falling on both sides of $x=2$, so the stationary point $(2,2)$ is a horizontal saddle, not an extremum.

## Solution

Plot $(0,3)$, $(2,2)$, $(6,0)$.

- $f' < 0$ on both $(0,2)$ and $(2,6)$: the curve falls throughout, but stops momentarily at $x=2$ ($f'(2)=0$). Since $f'$ does not change sign, $(2,2)$ is a horizontal inflection (saddle), not a maximum or minimum.
- $f'' < 0$ on $(0,1)$: concave down at the start.
- $f'' > 0$ on $(1,2)$: concave up just before $x=2$.
- $f'' < 0$ on $(2,6)$: concave down again after $x=2$.

Sketch: from $(0,3)$ the curve falls, bending downward until $x=1$, then bends upward so that it approaches $(2,2)$ horizontally (a "terrace"); immediately after, it is concave down again, so it falls more and more steeply and then eases off toward $(6,0)$ with a downward bend. The concavity changes at $x=1$ and $x=2$, so there are inflection points there.
