---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q219
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q219.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$f(x) = \sqrt{\sin x} \text{ on } [0, \pi]$$

## Hint

On $(0, \pi)$, $\sin x > 0$. Differentiate with the chain rule and simplify $f''$ over the common denominator $4\sin^{3/2} x$.

## Solution

On $(0, \pi)$ we have $\sin x > 0$, so $f$ is differentiable there:

$$f'(x) = \frac{\cos x}{2\sqrt{\sin x}},$$

$$f''(x) = \frac{1}{2}\left(-\sqrt{\sin x} - \frac{\cos^2 x}{2\sin^{3/2} x}\right) = -\frac{2\sin^2 x + \cos^2 x}{4\sin^{3/2} x} = -\frac{1 + \sin^2 x}{4\sin^{3/2} x}.$$

**Increasing/decreasing.** On $(0, \pi)$, $\sqrt{\sin x} > 0$, so $f'$ has the sign of $\cos x$:
- Increasing on $(0, \tfrac{\pi}{2})$.
- Decreasing on $(\tfrac{\pi}{2}, \pi)$.

Maximum: $f(\tfrac{\pi}{2}) = 1$; minimum at the endpoints: $f(0) = f(\pi) = 0$.

**Concavity.** Since $1 + \sin^2 x > 0$ and $\sin^{3/2} x > 0$, $f''(x) < 0$ throughout $(0, \pi)$: the graph is concave down on the whole interval and there are no inflection points.

**Sketch.** The graph is a single arch, rising steeply from $(0,0)$ to the top $(\tfrac{\pi}{2}, 1)$ and falling back to $(\pi, 0)$, always bending downward.
