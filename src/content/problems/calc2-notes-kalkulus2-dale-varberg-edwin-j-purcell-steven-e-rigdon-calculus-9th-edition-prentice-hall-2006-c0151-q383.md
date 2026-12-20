---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q383
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q383.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$g(x) = \frac{x^2+x-6}{x-1}$$

## Hint

Divide out: $x^2 + x - 6 = (x-1)(x+2) - 4$, so $g(x) = x + 2 - \frac{4}{x-1}$. The slant asymptote is $y = x + 2$ and $x = 1$ is a vertical asymptote.

## Solution

The domain is $x \ne 1$; $x = 1$ is a vertical asymptote. Since
$$g(x) = x + 2 - \frac{4}{x-1},$$
the line $y = x + 2$ is a slant asymptote. Factoring the numerator, $g(x) = \frac{(x+3)(x-2)}{x-1}$, so the intercepts are $(-3,0)$, $(2,0)$ and $(0,6)$.

$$g'(x) = \frac{(2x+1)(x-1) - (x^2+x-6)}{(x-1)^2} = \frac{x^2 - 2x + 5}{(x-1)^2}.$$
Because $x^2 - 2x + 5 = (x-1)^2 + 4 > 0$, $g$ is increasing on $(-\infty,1)$ and on $(1,\infty)$, with no critical points and no extrema.

$$g''(x) = -\frac{8}{(x-1)^3},$$
so $g$ is concave up for $x < 1$ and concave down for $x > 1$; there is no inflection point (the concavity changes only across the pole $x = 1$).

Limits: $g(x) \to +\infty$ as $x \to 1^-$ and $g(x) \to -\infty$ as $x \to 1^+$.

Sketch: two increasing branches. The left branch rises from the slant asymptote through $(-3,0)$ and blows up at $x = 1$. The right branch comes down from $-\infty$ at $x = 1$, passes through $(2,0)$, and settles onto the slant asymptote.

$$\boxed{\text{increasing on } (-\infty,1) \text{ and } (1,\infty), \text{ no extrema, asymptotes } x = 1 \text{ and } y = x + 2}$$
