---
id: "calc2-slides-01-differential-review-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 1
question_label: "Example 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (pp. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find the slopes of the tangent lines to the curve $y = f(x) = -x^{2} + 2x + 2$ at the points with $x$-coordinates $-1$, $\frac{1}{2}$, $2$, and $3$.

## Hint

The tangent slope at a point with $x$-coordinate $c$ is the limit of the difference quotient as $h \to 0$. Work out the limit once in terms of $c$, then substitute the four values.

## Solution

Calculate the slope at a general point $x = c$:

$$
\begin{aligned}
m_{\tan}
&= \lim_{h \to 0} \frac{f(c+h) - f(c)}{h} \\
&= \lim_{h \to 0} \frac{-(c+h)^2 + 2(c+h) + 2 - (-c^2 + 2c + 2)}{h} \\
&= \lim_{h \to 0} \frac{-c^2 - 2ch - h^2 + 2c + 2h + 2 + c^2 - 2c - 2}{h} \\
&= \lim_{h \to 0} \frac{h(-2c - h + 2)}{h} \\
&= \lim_{h \to 0} (-2c - h + 2) = -2c + 2.
\end{aligned}
$$

Substituting $c = -1$, $\frac{1}{2}$, $2$, $3$ gives $m_{\tan} = 4$, $1$, $-2$, $-4$ respectively, matching the tangent lines drawn on the graph of $y = -x^{2} + 2x + 2$.
