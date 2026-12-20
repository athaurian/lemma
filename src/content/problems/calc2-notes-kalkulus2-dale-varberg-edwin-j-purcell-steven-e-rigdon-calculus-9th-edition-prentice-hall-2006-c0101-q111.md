---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q111
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q111.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

Sketch the graph of $y = 1/(x + 1)$ and then find the equation of the tangent line at $\left(1, \frac{1}{2}\right)$ (see Example 3).

## Hint

The curve is a hyperbola shifted one unit left. Compute the slope at $x = 1$ from the limit of the difference quotient, then use point-slope form.

## Solution

The graph of $y = 1/(x + 1)$ is a hyperbola with vertical asymptote $x = -1$ and horizontal asymptote $y = 0$. It passes through $(0, 1)$ and $(1, 1/2)$.

The slope at $x = 1$ is
$$\lim_{h \to 0} \frac{\dfrac{1}{(1 + h) + 1} - \dfrac{1}{2}}{h} = \lim_{h \to 0} \frac{\dfrac{2 - (h + 2)}{2(h + 2)}}{h} = \lim_{h \to 0} \frac{-1}{2(h + 2)} = -\frac{1}{4}.$$
The tangent line through $(1, 1/2)$ is therefore
$$y - \frac{1}{2} = -\frac{1}{4}(x - 1),$$
that is,
$$y = -\frac{x}{4} + \frac{3}{4}.$$
