---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 32
question_label: "Sample Test 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 31-36, sketch the graph of the given function $f$ in the region $(-\pi, \pi)$, unless otherwise indicated, labeling all extrema (local and global) and the inflection points and showing any asymptotes. Be sure to make use of $f'$ and $f''$.

$$f(x) = \sin x - \tan x$$

## Hint

The domain excludes $\pm\frac\pi2$; note $f$ is odd and $f' \le 0$.

## Solution

The domain is $(-\pi, \pi)$ except $x = \pm\frac\pi2$. $f$ is odd, and
$$f'(x) = \cos x - \sec^2x = \frac{\cos^3x - 1}{\cos^2x} \le 0,$$
with $f'(0) = 0$. So $f$ decreases on each interval of its domain.
$$f''(x) = -\sin x\left(1 + \frac{2}{\cos^3x}\right) = 0 \Rightarrow x = 0,$$
and $f''$ changes sign at $0$: the only inflection point is $(0,0)$. As $x \to \pm\frac\pi2$, $f \to \mp\infty$; at $x = 0$ also $f = 0$, and $f(\pm\pi) = 0$.

Sketch: three decreasing pieces, with vertical asymptotes at $x = \pm\frac\pi2$, passing through the origin with a horizontal tangent there.
