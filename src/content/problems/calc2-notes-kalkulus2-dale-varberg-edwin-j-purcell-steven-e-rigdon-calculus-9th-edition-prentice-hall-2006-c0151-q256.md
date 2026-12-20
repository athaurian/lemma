---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q256
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q256.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$\Psi(\theta) = \sin^2 \theta, \quad -\frac{\pi}{2} < \theta < \frac{\pi}{2}$$

## Hint

$\Psi'(\theta) = \sin 2\theta$ vanishes at $\theta = 0$ in this interval; $\Psi''(\theta) = 2\cos 2\theta$.

## Solution

$$\Psi'(\theta) = 2\sin\theta\cos\theta = \sin 2\theta, \qquad \Psi''(\theta) = 2\cos 2\theta.$$

On $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$ the only solution of $\Psi'(\theta) = 0$ is $\theta = 0$. (The points $\pm\tfrac{\pi}{2}$ are not in the open interval.)

**(a) First Derivative Test.** For $\theta < 0$, $\sin 2\theta < 0$; for $\theta > 0$, $\sin 2\theta > 0$. The derivative changes from negative to positive, so $\theta = 0$ gives a local minimum.

**(b) Second Derivative Test.** $\Psi''(0) = 2 > 0$, confirming a local minimum.

Value: $\Psi(0) = 0$ (local minimum).
