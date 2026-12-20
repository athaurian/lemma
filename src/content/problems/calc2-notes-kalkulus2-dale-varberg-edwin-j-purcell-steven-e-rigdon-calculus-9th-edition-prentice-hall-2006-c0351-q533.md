---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q533
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 79
question_label: '79'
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

79. Draw the graph of $y = \pi/2 - \arcsin x$. Make a conjecture. Prove it.

## Hint

Compare with $\arccos x$: check that $\cos\left(\frac{\pi}{2}-\arcsin x\right) = x$.

## Solution

The conjecture is that the graph is that of $y = \arccos x$, that is,
$$\frac{\pi}{2} - \arcsin x = \arccos x, \qquad -1 \le x \le 1.$$

Proof. Let $\theta = \arcsin x$, so $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and $\sin\theta = x$. Then $\frac{\pi}{2}-\theta \in [0, \pi]$, and
$$\cos\left(\frac{\pi}{2}-\theta\right) = \sin\theta = x.$$
On $[0,\pi]$ the cosine is one-to-one, and $\arccos x$ is by definition the unique angle in $[0,\pi]$ whose cosine is $x$. Hence $\frac{\pi}{2}-\theta = \arccos x$, that is,
$$\frac{\pi}{2} - \arcsin x = \arccos x.$$
The graph decreases from $\pi$ at $x = -1$ to $0$ at $x = 1$.
