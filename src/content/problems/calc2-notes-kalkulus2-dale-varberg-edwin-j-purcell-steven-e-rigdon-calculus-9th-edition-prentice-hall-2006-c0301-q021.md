---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q021"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q021.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

The region in the first quadrant bounded by $x = 0$, $y = \sin(x^2)$, and $y = \cos(x^2)$ is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

The curves cross where $x^2 = \pi/4$. On the interval from $x = 0$ to that point, $\cos(x^2)$ is the upper curve, and a vertical slice gives a shell of radius $x$.

## Solution

The two curves meet where
$$\sin(x^2) = \cos(x^2) \implies x^2 = \frac{\pi}{4} \implies x = \frac{\sqrt{\pi}}{2}.$$
At $x = 0$ we have $\cos(0) = 1 > \sin(0) = 0$, so on $\left[0, \frac{\sqrt{\pi}}{2}\right]$ the curve $y = \cos(x^2)$ lies above $y = \sin(x^2)$. The region is
$$R = \left\{(x, y) : 0 \le x \le \frac{\sqrt{\pi}}{2},\ \sin(x^2) \le y \le \cos(x^2)\right\}.$$

A vertical slice at $x$ sweeps a shell of radius $x$ and height $\cos(x^2) - \sin(x^2)$, so
$$V = 2\pi\int_{0}^{\sqrt{\pi}/2} x\left[\cos(x^2) - \sin(x^2)\right]dx.$$

With $u = x^2$ and $du = 2x\,dx$,
$$V = \pi\int_{0}^{\pi/4}\left(\cos u - \sin u\right)du = \pi\left[\sin u + \cos u\right]_{0}^{\pi/4} = \pi\left[\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\right) - 1\right] = \pi\left(\sqrt{2} - 1\right).$$

The volume is $\boxed{\pi\left(\sqrt{2} - 1\right)}$.
