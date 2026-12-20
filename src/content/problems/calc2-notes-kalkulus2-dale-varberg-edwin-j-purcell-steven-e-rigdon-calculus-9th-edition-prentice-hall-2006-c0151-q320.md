---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q320
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q320.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Find the equation of the line that is tangent to the ellipse $b^{2}x^{2} + a^{2}y^{2} = a^{2}b^{2}$ in the first quadrant and forms with the coordinate axes the triangle with smallest possible area ($a$ and $b$ are positive constants).

## Hint

The tangent at $(x_{0}, y_{0})$ cuts the axes at $\left(\frac{a^{2}}{x_{0}}, 0\right)$ and $\left(0, \frac{b^{2}}{y_{0}}\right)$, so the area is $\frac{a^{2}b^{2}}{2x_{0}y_{0}}$.

## Solution

The ellipse is $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$. The tangent at a first-quadrant point $(x_{0}, y_{0})$ is

$$\frac{x_{0}x}{a^{2}} + \frac{y_{0}y}{b^{2}} = 1,$$

so its intercepts are $\frac{a^{2}}{x_{0}}$ and $\frac{b^{2}}{y_{0}}$, and the area of the triangle is

$$A = \frac{1}{2}\cdot\frac{a^{2}}{x_{0}}\cdot\frac{b^{2}}{y_{0}} = \frac{a^{2}b^{2}}{2x_{0}y_{0}}.$$

So we must maximize $x_{0}y_{0}$ subject to $\frac{x_{0}^{2}}{a^{2}} + \frac{y_{0}^{2}}{b^{2}} = 1$. Let $x_{0} = a\cos\theta$, $y_{0} = b\sin\theta$:

$$x_{0}y_{0} = ab\sin\theta\cos\theta = \frac{ab}{2}\sin 2\theta,$$

which is largest at $2\theta = \frac{\pi}{2}$, that is $x_{0} = \frac{a}{\sqrt{2}}$, $y_{0} = \frac{b}{\sqrt{2}}$. The minimum area is $A = ab$, and the tangent is

$$\frac{x}{a\sqrt{2}} + \frac{y}{b\sqrt{2}} = 1,$$

that is

$$\boxed{\frac{x}{a} + \frac{y}{b} = \sqrt{2}}.$$
