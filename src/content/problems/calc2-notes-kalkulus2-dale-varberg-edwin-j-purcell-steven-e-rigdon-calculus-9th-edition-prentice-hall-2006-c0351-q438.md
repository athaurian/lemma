---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q438
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 38
question_label: '38'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

38. Sketch the graph of $y = \cot^{-1} x$, assuming that it has been obtained by restricting the domain of the cotangent to $(0,\pi)$.

## Hint

Reflect the restricted cotangent graph across $y = x$: the inverse is defined on all reals with range $(0,\pi)$.

## Solution

With the cotangent restricted to $(0,\pi)$, where it is continuous and strictly decreasing from $+\infty$ to $-\infty$, the inverse $y = \cot^{-1} x$ is defined for every real $x$ and has these features.

- **Range and monotonicity:** $0 < y < \pi$, and $y$ decreases strictly as $x$ increases, since the restricted cotangent is strictly decreasing.
- **Asymptotes:** as $x\to-\infty$, $y\to\pi^{-}$ (horizontal asymptote $y = \pi$). As $x\to\infty$, $y\to0^{+}$ (horizontal asymptote $y = 0$).
- **Key points:** $\cot^{-1}(0) = \frac{\pi}{2}$, $\cot^{-1}(1) = \frac{\pi}{4}$, $\cot^{-1}(-1) = \frac{3\pi}{4}$, $\cot^{-1}\left(\frac{1}{\sqrt{3}}\right) = \frac{\pi}{3}$, $\cot^{-1}(-\sqrt{3}) = \frac{5\pi}{6}$.
- **Symmetry:** $\cot^{-1}(-x) = \pi - \cot^{-1} x$, so the graph is symmetric about the point $\left(0,\frac{\pi}{2}\right)$.

The graph is the reflection of the branch of $y = \cot x$ on $0 < x < \pi$ across the line $y = x$. It falls steeply from just below $\pi$ for large negative $x$, passes through $\left(0,\frac{\pi}{2}\right)$ and $\left(1,\frac{\pi}{4}\right)$, and flattens toward $0$ for large positive $x$.
