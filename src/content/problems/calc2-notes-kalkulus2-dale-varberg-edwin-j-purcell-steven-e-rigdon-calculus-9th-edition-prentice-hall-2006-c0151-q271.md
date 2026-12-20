---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q271
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q271.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find the critical points and use the test of your choice to decide which critical points give a local maximum value and which give a local minimum value. What are these local maximum and minimum values?

$$g(\theta) = |\sin\theta|, \quad 0 < \theta < 2\pi$$

## Hint

On $(0, \pi)$ the function is $\sin\theta$; on $(\pi, 2\pi)$ it is $-\sin\theta$. At $\theta = \pi$ it has a corner.

## Solution

Split at $\theta = \pi$:

$$g(\theta) = \begin{cases} \sin\theta, & 0 < \theta \le \pi, \\ -\sin\theta, & \pi < \theta < 2\pi. \end{cases}$$

- On $(0, \pi)$: $g' = \cos\theta$, zero at $\theta = \tfrac{\pi}{2}$, where $g = 1$ (local maximum, $g'$ changes from $+$ to $-$).
- At $\theta = \pi$: $g$ is continuous but not differentiable (a corner); $g(\pi) = 0$ is a local minimum.
- On $(\pi, 2\pi)$: $g' = -\cos\theta$, zero at $\theta = \tfrac{3\pi}{2}$, where $g = 1$ (local maximum).

Critical points: $\tfrac{\pi}{2}$, $\pi$, $\tfrac{3\pi}{2}$.

Local maximum values: $1$ at $\theta = \tfrac{\pi}{2}$ and at $\theta = \tfrac{3\pi}{2}$. Local minimum value: $0$ at $\theta = \pi$.
