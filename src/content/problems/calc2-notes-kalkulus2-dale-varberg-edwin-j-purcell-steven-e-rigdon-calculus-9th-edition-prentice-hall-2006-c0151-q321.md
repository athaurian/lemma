---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q321
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q321.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Find the greatest volume that a right circular cylinder can have if it is inscribed in a sphere of radius $r$.

## Hint

If the cylinder has radius $\rho$ and half-height $h$, then $\rho^{2} + h^{2} = r^{2}$.

## Solution

Let the cylinder have radius $\rho$ and height $2h$. Its top and bottom rims lie on the sphere, so

$$\rho^{2} + h^{2} = r^{2}.$$

The volume is

$$V = 2\pi\rho^{2}h = 2\pi\rho^{2}\sqrt{r^{2} - \rho^{2}}.$$

Maximizing $V$ is the same as maximizing $V^{2} = 4\pi^{2}\rho^{4}(r^{2} - \rho^{2})$. With $u = \rho^{2}$,

$$f(u) = u^{2}(r^{2} - u), \qquad f'(u) = 2ur^{2} - 3u^{2} = u(2r^{2} - 3u) = 0 \implies u = \frac{2r^{2}}{3}.$$

So $\rho^{2} = \frac{2r^{2}}{3}$, $h = \frac{r}{\sqrt{3}}$, and

$$\boxed{V = 2\pi\cdot\frac{2r^{2}}{3}\cdot\frac{r}{\sqrt{3}} = \frac{4\pi r^{3}}{3\sqrt{3}}}.$$
