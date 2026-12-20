---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q390
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q390.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = \sqrt{\sin x}$$

## Hint

The square root requires $\sin x \ge 0$. On one arch $x \in [0,\pi]$, differentiate $\sin^{1/2}x$ and use the second derivative for concavity.

## Solution

The domain is $[2k\pi, (2k+1)\pi]$ for integers $k$, since $\sin x \ge 0$ is required. The function is periodic with period $2\pi$, has range $[0,1]$, zeros at $x = k\pi$, and maximum $f(\tfrac{\pi}{2}+2k\pi) = 1$.

On $(0,\pi)$:
$$f'(x) = \frac{\cos x}{2\sqrt{\sin x}},$$
which is positive on $(0,\tfrac{\pi}{2})$ and negative on $(\tfrac{\pi}{2},\pi)$, so $f$ rises to $1$ at $\tfrac{\pi}{2}$ and falls back to $0$.

$$f''(x) = -\frac{\sin^2 x + 1}{4\,(\sin x)^{3/2}} < 0,$$
so each arch is concave down. As $x \to 0^+$ or $x \to \pi^-$, $f' \to \pm\infty$: the graph meets the axis with a vertical tangent.

Sketch: arches resembling those of $|\sin x|$ but flatter at the top and with vertical tangents at the endpoints, defined only where $\sin x \ge 0$.

$$\boxed{\text{domain } \bigcup_k [2k\pi, (2k+1)\pi], \quad \text{maxima } \left(\tfrac{\pi}{2}+2k\pi, 1\right), \quad \text{concave down on each arch}}$$
