---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q835
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 35
question_label: '35'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 35 and 36, find the intervals on which $f$ is increasing and the intervals on which $f$ is decreasing. Find where the graph of $f$ is concave upward and where it is concave downward. Find any extreme values and points of inflection. Then sketch the graph of $f$.

$$f(x) = \sin x+\cos x,\qquad -\frac{\pi}{2}\le x\le\frac{\pi}{2}$$

## Hint

Use $f'(x) = \cos x-\sin x$ and $f''(x) = -\sin x-\cos x$, and check the endpoints.

## Solution

$f'(x) = \cos x-\sin x$, which vanishes at $x = \pi/4$ (and at $x = -3\pi/4$, outside the interval).

- On $[-\pi/2,\pi/4)$, $\cos x > \sin x$, so $f' > 0$ and $f$ is increasing.
- On $(\pi/4,\pi/2]$, $\sin x > \cos x$, so $f' < 0$ and $f$ is decreasing.

Hence $f$ has a maximum value $f(\pi/4) = \frac{\sqrt{2}}{2}+\frac{\sqrt{2}}{2} = \sqrt{2}$ at $x = \pi/4$. The endpoints give $f(-\pi/2) = -1$ and $f(\pi/2) = 1$, so the minimum value is $-1$ at $x = -\pi/2$.

$f''(x) = -\sin x-\cos x$, which vanishes at $x = -\pi/4$. Since $f''(0) = -1 < 0$ and $f''(-\pi/2) = 1 > 0$, the graph is concave upward on $(-\pi/2,-\pi/4)$ and concave downward on $(-\pi/4,\pi/2)$. The point $x = -\pi/4$ is an inflection point, with $f(-\pi/4) = 0$.

Sketch: an arch rising from $(- \pi/2, -1)$ through the inflection point $(-\pi/4, 0)$ to the peak $(\pi/4, \sqrt{2})$, then falling to $(\pi/2, 1)$.
