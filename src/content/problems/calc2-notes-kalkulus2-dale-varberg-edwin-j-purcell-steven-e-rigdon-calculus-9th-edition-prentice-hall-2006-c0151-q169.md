---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q169
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q169.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$h(r) = \frac{1}{r}; \qquad I = [-1,3]$$

## Hint

The derivative never vanishes, but the function blows up at $r = 0$.

## Solution

$$h'(r) = -\frac{1}{r^2} \ne 0 \text{ for } r \ne 0,$$

so there are no stationary points; $r = 0$ is a point where $h$ is undefined (a vertical asymptote). Endpoint values:

$$h(-1) = -1, \qquad h(3) = \frac{1}{3}.$$

But $\dfrac{1}{r} \to +\infty$ as $r \to 0^{+}$ and $\dfrac{1}{r} \to -\infty$ as $r \to 0^{-}$, so the function is unbounded on the interval.

$$\boxed{\text{No maximum and no minimum (the function is unbounded near } r = 0\text{)}}$$
