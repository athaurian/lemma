---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q534
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 80
question_label: '80'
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

80. Draw the graph of $y = \sin(\arcsin x)$ on $[-1,1]$. Then draw the graph of $y = \arcsin(\sin x)$ on $[-2\pi,2\pi]$. Explain the differences that you observe.

## Hint

On $[-1,1]$, $\arcsin x$ is the angle whose sine is $x$. For the second graph, note that $\arcsin$ always returns a value in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

## Solution

First graph: for $x \in [-1,1]$, $\sin(\arcsin x) = x$ by the definition of $\arcsin$. The graph is the straight line segment $y = x$ from $(-1,-1)$ to $(1,1)$.

Second graph: $\arcsin(\sin x)$ equals the principal value of the angle. Since $\sin$ is periodic and $\arcsin$ returns a value in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, the graph is a sawtooth:
$$
y = \begin{cases}
x+2\pi, & -2\pi \le x \le -\frac{3\pi}{2},\\[2pt]
-x-\pi, & -\frac{3\pi}{2} \le x \le -\frac{\pi}{2},\\[2pt]
x, & -\frac{\pi}{2} \le x \le \frac{\pi}{2},\\[2pt]
\pi-x, & \frac{\pi}{2} \le x \le \frac{3\pi}{2},\\[2pt]
x-2\pi, & \frac{3\pi}{2} \le x \le 2\pi.
\end{cases}
$$

The difference is explained by composition order. $\sin(\arcsin x)$ first maps $x$ to an angle in $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$, where $\sin$ is one-to-one, so the two operations undo each other. $\arcsin(\sin x)$ first applies the periodic, non-one-to-one $\sin$, then $\arcsin$ folds the result back into $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$: wherever $\sin x$ is outside its monotonic interval, the output is reflected, producing the repeating triangular pattern, while on $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ it agrees with $y = x$.
