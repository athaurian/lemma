---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q392
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q392.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$g(t) = \tan^2 t$$

## Hint

$g$ is undefined where $\cos t = 0$. On each branch, $g'(t) = 2\tan t\,\sec^2 t$ and $g''(t) = 2\sec^2 t\,(\sec^2 t + 2\tan^2 t) > 0$.

## Solution

The domain is $t \ne \tfrac{\pi}{2} + k\pi$, with vertical asymptotes there. Since $\tan^2(t+\pi) = \tan^2 t$, the period is $\pi$; $g$ is even and its range is $[0,\infty)$.

$$g'(t) = 2\tan t\,\sec^2 t = \frac{2\sin t}{\cos^3 t},$$
which vanishes when $t = k\pi$. On $(0,\tfrac{\pi}{2})$, $g' > 0$; on $(-\tfrac{\pi}{2},0)$, $g' < 0$. Hence
$$g(k\pi) = 0 \text{ are minima}.$$

$$g''(t) = 2\sec^4 t + 4\tan^2 t\,\sec^2 t = 2\sec^2 t\left(\sec^2 t + 2\tan^2 t\right) > 0,$$
so each branch is concave up with no inflection points.

Limits: $g(t) \to +\infty$ as $t \to \pm\tfrac{\pi}{2}$ from within a branch.

Sketch: repeated U-shaped branches on each interval $\left(-\tfrac{\pi}{2}+k\pi, \tfrac{\pi}{2}+k\pi\right)$, touching 0 at $t = k\pi$ and shooting to $+\infty$ at both ends.

$$\boxed{\text{period } \pi, \text{ minima } (k\pi, 0), \text{ concave up on every branch, asymptotes } t = \tfrac{\pi}{2}+k\pi}$$
