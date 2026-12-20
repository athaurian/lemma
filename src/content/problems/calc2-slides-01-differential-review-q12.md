---
id: "calc2-slides-01-differential-review-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 12
question_label: "Example 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (pp. 52-53)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "Figure 5 of the source deck is re-created in TikZ; the embedded figure shows f and L over [0, pi] as in panel (a)."
---

## Problem

Find and plot the linear approximation to $f(x) = 1 + \sin 2x$ at $x = \pi/2$.

## Hint

For a function differentiable at $a$, the linear approximation is $L(x) = f(a) + f'(a)(x - a)$. Here $a = \pi/2$, and $f'(x) = 2\cos 2x$.

## Solution

With $f(x) = 1 + \sin 2x$ and $f'(x) = 2\cos 2x$,

$$
\begin{aligned}
L(x)
&= f(\pi/2) + f'(\pi/2)(x - \pi/2) \\
&= (1 + \sin \pi) + (2\cos \pi)(x - \pi/2) \\
&= 1 - 2(x - \pi/2) = (1 + \pi) - 2x.
\end{aligned}
$$

![Graph of f(x) = 1 + sin 2x and its linear approximation L(x) = (1 + pi) - 2x over [0, pi]](/diagrams/calc2-slides-01-differential-review-q12-fig1.svg)

The line touches the curve at $(\pi/2, 1)$: the approximation is very good near $\pi/2$ and worsens as $x$ moves away from it.
