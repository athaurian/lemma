---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q211"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 34
question_label: "Sample Test 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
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

$$f(x) = 2x - \cot x; \quad (0, \pi)$$

## Hint

Analyze $f'$ and $f''$ on $(0, \pi)$.

## Solution

$f'(x) = 2 + \csc^2x > 0$, so $f$ increases from $-\infty$ (as $x \to 0^+$, $\cot x \to +\infty$) to $+\infty$ (as $x \to \pi^-$, $\cot x \to -\infty$); there are no extrema.
$$f''(x) = -2\csc^2x\cot x = 0 \Rightarrow \cot x = 0 \Rightarrow x = \frac\pi2,$$
with $f\left(\frac\pi2\right) = \pi$. Concave down on $\left(0, \frac\pi2\right)$ and concave up on $\left(\frac\pi2, \pi\right)$, so $\left(\frac\pi2, \pi\right)$ is the inflection point.

Sketch: curve rising from $-\infty$ near the $y$-axis, crossing the $x$-axis, with an inflection at $(\pi/2, \pi)$, then rising to $+\infty$ near $x = \pi$.
