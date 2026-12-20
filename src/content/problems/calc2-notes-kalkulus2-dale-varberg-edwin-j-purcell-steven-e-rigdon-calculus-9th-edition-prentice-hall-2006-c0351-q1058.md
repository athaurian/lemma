---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1058
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 58
question_label: '58'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1058.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

58. The gudermannian of $t$ is defined by
$$\operatorname{gd}(t) = \tan^{-1}(\sinh t)$$
Show that
(a) $\operatorname{gd}$ is odd and increasing with an inflection point at the origin;
(b) $\operatorname{gd}(t) = \sin^{-1}(\tanh t) = \int_0^t \operatorname{sech} u\,du$.

## Hint

Differentiate: $\operatorname{gd}'(t) = \operatorname{sech} t$, then $\operatorname{gd}''(t) = -\operatorname{sech} t\tanh t$. For (b), let $y = \tan^{-1}(\sinh t)$ and compute $\sin y$.

## Solution

(a) Since $\sinh$ is odd and $\tan^{-1}$ is odd, $\operatorname{gd}(-t) = -\operatorname{gd}(t)$. Next,
$$\operatorname{gd}'(t) = \frac{\cosh t}{1 + \sinh^2 t} = \frac{\cosh t}{\cosh^2 t} = \operatorname{sech} t > 0,$$
so gd is increasing. Moreover
$$\operatorname{gd}''(t) = -\operatorname{sech} t\tanh t,$$
which is positive for $t < 0$, zero at $t = 0$, and negative for $t > 0$: the origin is an inflection point.

(b) Let $y = \operatorname{gd}(t)$, so $\tan y = \sinh t$ and $y \in (-\pi/2, \pi/2)$. Then
$$\sin y = \frac{\tan y}{\sqrt{1 + \tan^2 y}} = \frac{\sinh t}{\cosh t} = \tanh t,$$
hence $y = \sin^{-1}(\tanh t)$. Finally, $\operatorname{gd}(0) = 0$ and $\operatorname{gd}'(u) = \operatorname{sech} u$, so by the Fundamental Theorem of Calculus
$$\operatorname{gd}(t) = \int_0^t \operatorname{sech} u\,du.$$
