---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q418
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q418.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Use a graphing calculator or a CAS to plot the graphs of each of the following functions on the indicated interval. Determine the coordinates of any of the global extrema and any inflection points. You should be able to give answers that are accurate to at least one decimal place. Restrict the $y$-axis window to $-5 \le y \le 5$.

(a) $f(x) = x^2\tan x$; $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$

(b) $f(x) = x^3\tan x$; $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$

(c) $f(x) = 2x + \sin x$; $[-\pi, \pi]$

(d) $f(x) = x - \frac{\sin x}{2}$; $[-\pi, \pi]$

## Hint

Use the CAS to factor $f'$ and $f''$: on $(-\tfrac{\pi}{2},\tfrac{\pi}{2})$ remember that $\tan x$ blows up at the endpoints, while on $[-\pi,\pi]$ the closed endpoints themselves can be global extrema.

## Solution

(a) $f(x) = x^2\tan x$ on $\left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)$: $f'(x) = x\left(\tfrac{x}{\cos^2 x} + 2\tan x\right)$ and the bracket $B(x) = x\sec^2x + 2\tan x$ satisfies $B'(x) = \sec^2 x\,(3 + 2x\tan x) > 0$, so $B$ has only the zero $x=0$ and $f' > 0$ on both sides of it: $f$ increases across its whole interval with a stationary inflection at $(0,0)$ (the $y$-axis window shows it crossing the axis). As $x \to \pm\tfrac{\pi}{2}$, $f \to \pm\infty$, so there are no global extrema. Inflection: $(0,0)$.

(b) $f(x) = x^3\tan x$ on $\left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)$: here $x^3\tan x \ge 0$, and $f'(x) = x^2(3\tan x + x\sec^2x)$ with $f' < 0$ for $x<0$, $f' > 0$ for $x>0$: the global minimum is $(0,0)$, and there is no global maximum ($f \to +\infty$ at both ends). $f''(x) = 2x\left(3\tan x + 3x\sec^2 x + x^2\sec^2x\tan x\right)$ has a sign change only at $x=0$, where $f''$ is positive on both sides (since the bracket is odd), so there are no inflection points.

(c) $f(x) = 2x + \sin x$ on $[-\pi,\pi]$: $f'(x) = 2 + \cos x > 0$, so $f$ is increasing; the global extrema are at the endpoints:
$$\text{global min } (-\pi, -2\pi) \approx (-3.1, -6.3), \qquad \text{global max } (\pi, 2\pi) \approx (3.1, 6.3).$$
$f''(x) = -\sin x$ changes sign at $x = 0$: inflection point $(0,0)$.

(d) $f(x) = x - \frac{\sin x}{2}$ on $[-\pi,\pi]$: $f'(x) = 1 - \frac{\cos x}{2} > 0$, so $f$ is increasing and the extrema are at the endpoints:
$$\text{global min } (-\pi, -\pi) \approx (-3.1, -3.1), \qquad \text{global max } (\pi, \pi) \approx (3.1, 3.1).$$
$f''(x) = \frac{\sin x}{2}$ changes sign at $x=0$: inflection point $(0,0)$.

$$
\boxed{\begin{aligned}
&\text{(a) no global extrema; inflection } (0,0) \\
&\text{(b) global min } (0,0); \text{ no inflection points} \\
&\text{(c) global min } (-\pi,-2\pi), \text{ global max } (\pi,2\pi); \text{ inflection } (0,0) \\
&\text{(d) global min } (-\pi,-\pi), \text{ global max } (\pi,\pi); \text{ inflection } (0,0)
\end{aligned}}
$$
