---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q233
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 39
question_label: '39'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to prove each statement if $0 < x < y$.

(a) $x^2 < y^2$

(b) $\sqrt{x} < \sqrt{y}$

(c) $\dfrac{1}{x} > \dfrac{1}{y}$

## Hint

For each part, study the monotonicity of the corresponding function $f(t)$ on $(0, \infty)$.

## Solution

Throughout, $0 < x < y$.

**(a)** Let $f(t) = t^2$ on $(0, \infty)$. Then $f'(t) = 2t > 0$, so $f$ is increasing on $(0, \infty)$ by the Monotonicity Theorem. Since $x < y$,

$$x^2 = f(x) < f(y) = y^2.$$

**(b)** Let $g(t) = \sqrt{t}$ on $(0, \infty)$. Then $g'(t) = \dfrac{1}{2\sqrt{t}} > 0$, so $g$ is increasing. Hence $x < y$ gives

$$\sqrt{x} < \sqrt{y}.$$

**(c)** Let $h(t) = \dfrac{1}{t}$ on $(0, \infty)$. Then $h'(t) = -\dfrac{1}{t^2} < 0$, so $h$ is decreasing on $(0, \infty)$. Since $x < y$,

$$\frac{1}{x} = h(x) > h(y) = \frac{1}{y}.$$

$\blacksquare$
