---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q235
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q235.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Determine $a$ and $b$ so that $f(x) = a\sqrt{x} + \dfrac{b}{\sqrt{x}}$ has the point $(4, 13)$ as an inflection point.

## Hint

An inflection point needs both $f(4) = 13$ and $f''(4) = 0$ (with a change of concavity there).

## Solution

Differentiate:

$$f'(x) = \frac{a}{2\sqrt{x}} - \frac{b}{2x^{3/2}},$$

$$f''(x) = -\frac{a}{4x^{3/2}} + \frac{3b}{4x^{5/2}} = \frac{3b - ax}{4x^{5/2}}.$$

The conditions are $f(4) = 13$ and $f''(4) = 0$:

$$2a + \frac{b}{2} = 13, \qquad \frac{3b - 4a}{4 \cdot 4^{5/2}} = 0 \;\Longrightarrow\; 3b = 4a.$$

From $3b = 4a$ we get $b = \tfrac{4a}{3}$. Substituting:

$$2a + \frac{1}{2}\cdot\frac{4a}{3} = 2a + \frac{2a}{3} = \frac{8a}{3} = 13 \;\Longrightarrow\; a = \frac{39}{8},$$

and then $b = \dfrac{4}{3}\cdot\dfrac{39}{8} = \dfrac{13}{2}$.

Check: $f(4) = \frac{39}{8}\cdot 2 + \frac{13/2}{2} = \frac{39}{4} + \frac{13}{4} = 13$. Since $f''(x) = \frac{3b - ax}{4x^{5/2}} = \frac{13/2 - \frac{39}{8}x}{4x^{5/2}}$, its numerator changes sign at $x = 4$, so the concavity really changes there.

$$\boxed{a = \frac{39}{8}, \quad b = \frac{13}{2}}$$
