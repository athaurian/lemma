---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q437
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q437.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$S(\theta) = \sin\theta; \quad [-\pi,\pi]$$

## Hint

$S$ is continuous and differentiable everywhere; the secant slope is $\frac{\sin\pi - \sin(-\pi)}{2\pi} = 0$. Solve $\cos c = 0$.

## Solution

$S$ is continuous on $[-\pi,\pi]$ and differentiable on $(-\pi,\pi)$: MVT applies. Since $S(\pi) = S(-\pi) = 0$, the secant slope is
$$\frac{0-0}{2\pi} = 0.$$
Set $S'(c) = \cos c = 0$, giving $c = \pm\tfrac{\pi}{2}$, both in $(-\pi,\pi)$.

Sketch: one full arch of the sine curve, from $(-\pi,0)$ up to $(\tfrac{\pi}{2},1)$, down to $(\pi,0)$.

$$\boxed{\text{MVT applies; } c = \pm\frac{\pi}{2}}$$
