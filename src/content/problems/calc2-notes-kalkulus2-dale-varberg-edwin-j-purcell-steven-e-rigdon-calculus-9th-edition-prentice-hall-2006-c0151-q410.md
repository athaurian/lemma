---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q410
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q410.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

[CAS] In Problems 43-47, the graph of $y = f(x)$ depends on a parameter $c$. Using a CAS, investigate how the extremum and inflection points depend on the value of $c$. Identify the values of $c$ at which the basic shape of the curve changes.

$$f(x) = \frac{cx}{4 + (cx)^2}$$

## Hint

For $c \ne 0$ substitute $u = cx$: the graph is just $\frac{u}{4+u^2}$ rescaled horizontally. The only degenerate case is $c = 0$.

## Solution

For $c = 0$, $f(x) = 0$: a horizontal line.

For $c \ne 0$, put $u = cx$. Then $f = \frac{u}{4+u^2}$, an odd function of $u$, so the graph is the fixed curve $\frac{u}{4+u^2}$ horizontally compressed by $|c|$ (and reflected when $c<0$).

$$f'(x) = \frac{c\left(4 - c^2x^2\right)}{\left(4+c^2x^2\right)^2},$$
so the critical points are $x = \pm\frac{2}{c}$: for $c > 0$, $f\left(\frac{2}{c}\right) = \frac14$ is a local maximum and $f\left(-\frac{2}{c}\right) = -\frac14$ is a local minimum (swapped for $c<0$).

$$f''(x) = \frac{2c^3x\left(c^2x^2 - 12\right)}{\left(4+c^2x^2\right)^3},$$
so the inflection points are at $x = 0$ and $x = \pm\frac{2\sqrt{3}}{c}$, with values $0$ and $\pm\frac{\sqrt{3}}{8}$.

$$\boxed{\text{shape changes only at } c = 0; \text{ for } c \ne 0: \text{ extrema } \left(\pm\tfrac{2}{c}, \pm\tfrac14\right), \text{ inflections } x = 0, \pm\tfrac{2\sqrt{3}}{c}}$$
