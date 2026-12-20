---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q532
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 78
question_label: '78'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

78. Draw the graphs of
$$y = \arcsin x \qquad \text{and} \qquad y = \arctan\left(x/\sqrt{1-x^2}\right)$$
using the same axes. Make a conjecture. Prove it.

## Hint

Set $\theta = \arcsin x$ and rewrite $x/\sqrt{1-x^2}$ in terms of $\sin\theta$ and $\cos\theta$.

## Solution

Both graphs coincide for $-1 < x < 1$: the conjecture is
$$\arcsin x = \arctan\left(\frac{x}{\sqrt{1-x^2}}\right), \qquad -1 < x < 1.$$

Proof. Let $\theta = \arcsin x$, so $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ and $\sin\theta = x$. Since $\cos\theta > 0$ on this interval,
$$\sqrt{1-x^2} = \sqrt{1-\sin^2\theta} = \cos\theta,$$
and therefore
$$\frac{x}{\sqrt{1-x^2}} = \frac{\sin\theta}{\cos\theta} = \tan\theta.$$
Because $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, where $\arctan(\tan\theta) = \theta$,
$$\arctan\left(\frac{x}{\sqrt{1-x^2}}\right) = \theta = \arcsin x.$$
The second expression is undefined at $x = \pm 1$ because the denominator vanishes, while $\arcsin(\pm 1) = \pm\frac{\pi}{2}$ is the limit of both sides. The graph is the familiar arcsin curve, increasing from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$.
