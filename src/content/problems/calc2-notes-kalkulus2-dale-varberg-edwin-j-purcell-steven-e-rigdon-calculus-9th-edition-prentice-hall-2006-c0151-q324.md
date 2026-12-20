---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q324
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q324.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

The illumination at a point is inversely proportional to the square of the distance of the point from the light source and directly proportional to the intensity of the light source. If two light sources are $s$ feet apart and their intensities are $I_{1}$ and $I_{2}$ respectively, at what point between them will the sum of their illuminations be a minimum?

## Hint

At $x$ feet from the first source the illumination is $\frac{kI_{1}}{x^{2}} + \frac{kI_{2}}{(s - x)^{2}}$.

## Solution

Let the point be $x$ feet from the source of intensity $I_{1}$, so it is $s - x$ feet from the other source. The total illumination is

$$E(x) = \frac{kI_{1}}{x^{2}} + \frac{kI_{2}}{(s - x)^{2}}, \qquad 0 < x < s.$$

$$E'(x) = -\frac{2kI_{1}}{x^{3}} + \frac{2kI_{2}}{(s - x)^{3}} = 0 \implies \frac{(s - x)^{3}}{x^{3}} = \frac{I_{2}}{I_{1}} \implies \frac{s - x}{x} = \left(\frac{I_{2}}{I_{1}}\right)^{1/3}.$$

Solving,

$$\boxed{x = \frac{s\, I_{1}^{1/3}}{I_{1}^{1/3} + I_{2}^{1/3}}}$$

feet from the source of intensity $I_{1}$. Since $E(x) \to \infty$ at both endpoints and $E''(x) > 0$, this is the minimum.
