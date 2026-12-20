---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q187
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Sketch the graph of a function with the given properties:

$f$ is differentiable, has domain $[0,6]$, reaches a maximum of $6$ (attained when $x = 3$) and a minimum of $0$ (attained when $x = 0$). Additionally, $x = 5$ is a stationary point.

## Hint

Differentiable means no corners, and a stationary point means a horizontal tangent.

## Solution

One possible sketch: start at $(0,0)$, rise smoothly to the peak $(3,6)$, then stay just below $6$ while descending gently, with a horizontal tangent at $x = 5$, and end at about $(6,5.99)$.

An explicit example is

$$f(x) = 6 - \frac{2}{3}(x-3)^2 e^{-x}, \qquad 0 \le x \le 6.$$

Indeed $f(0) = 0$, $f(3) = 6$, and

$$f'(x) = -\frac{2}{3}(x-3)e^{-x}\big(5-x\big),$$

so $f'(5) = 0$. Since $(x-3)^2 e^{-x} \ge 0$ with equality only at $x = 3$, the maximum $6$ is attained only at $x = 3$; and $(x-3)^2 e^{-x} \le 9$ on $[0,6]$ (with equality only at $x = 0$), so $f \ge 0$ with equality only at $x = 0$.

$$\boxed{\text{One answer: } f(x) = 6 - \tfrac{2}{3}(x-3)^2 e^{-x}}$$
