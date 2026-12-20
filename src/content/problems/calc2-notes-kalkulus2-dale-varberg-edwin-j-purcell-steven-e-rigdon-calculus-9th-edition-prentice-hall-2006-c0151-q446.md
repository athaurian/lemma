---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q446
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Show that if $f$ is the quadratic function defined by $f(x) = \alpha x^2 + \beta x + \gamma$, $\alpha \ne 0$, then the number $c$ of the Mean Value Theorem is always the midpoint of the given interval $[a,b]$.

## Hint

Compute $f'(x) = 2\alpha x + \beta$ and the secant slope $\frac{f(b)-f(a)}{b-a}$; note $b^2 - a^2 = (b-a)(b+a)$.

## Solution

Here $f'(x) = 2\alpha x + \beta$. The secant slope is
$$\frac{f(b) - f(a)}{b - a} = \frac{\alpha(b^2 - a^2) + \beta(b-a)}{b-a} = \alpha(b+a) + \beta.$$
The MVT guarantees $f'(c) = \frac{f(b)-f(a)}{b-a}$, i.e.
$$2\alpha c + \beta = \alpha(a+b) + \beta,$$
so $2\alpha c = \alpha(a+b)$. Since $\alpha \ne 0$,
$$c = \frac{a+b}{2},$$
which is exactly the midpoint of $[a,b]$.

$$\boxed{c = \frac{a+b}{2}}$$
