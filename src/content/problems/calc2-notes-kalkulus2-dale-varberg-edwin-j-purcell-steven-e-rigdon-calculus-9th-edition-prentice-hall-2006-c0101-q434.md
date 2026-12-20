---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q434
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q434.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Let $f(x) = \cos^3 x - 1.25\cos^2 x + 0.225$. Find $f'(x_0)$ at that point $x_0$ in $[\pi/2, \pi]$ where $f(x_0) = 0$.

## Hint

Put $c = \cos x$. Then $f(x) = 0$ becomes a cubic in $c$, which you can solve numerically before evaluating $f'(x_0)$.

## Solution

On $[\pi/2, \pi]$ we have $c = \cos x$ in $[-1, 0]$, and
$$f(x) = c^3 - 1.25c^2 + 0.225.$$

Solving $c^3 - 1.25c^2 + 0.225 = 0$ numerically gives the roots $-0.3724$, $0.5791$ and $1.0433$. Only $-0.3724$ lies in $[-1, 0]$, so
$$c_0 = \cos x_0 \approx -0.3724, \qquad x_0 = \arccos(-0.3724) \approx 1.9524.$$

Differentiating,
$$f'(x) = -3\cos^2 x\sin x + 2.5\cos x\sin x = \sin x\cos x(2.5 - 3\cos x).$$

At $x_0$, $\sin x_0 = \sqrt{1 - c_0^2} \approx 0.9280$, so
$$f'(x_0) \approx (0.9280)(-0.3724)(2.5 + 1.1172) \approx -1.250.$$
