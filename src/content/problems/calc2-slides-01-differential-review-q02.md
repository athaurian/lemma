---
id: "calc2-slides-01-differential-review-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 2
question_label: "Example 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (pp. 6-7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find the equation of the tangent line to the curve $y = 1/x$ at $(2, \frac{1}{2})$ (see Figure 7).

## Hint

Compute the slope at $x = 2$ from the limit of the difference quotient, then use the point-slope form $y - y_0 = m(x - x_0)$.

## Solution

Let $f(x) = 1/x$. The slope at $x = 2$ is

$$
\begin{aligned}
m_{\tan}
&= \lim_{h \to 0} \frac{f(2+h) - f(2)}{h}
= \lim_{h \to 0} \frac{\frac{1}{2+h} - \frac{1}{2}}{h} \\
&= \lim_{h \to 0} \frac{\frac{2}{2(2+h)} - \frac{2+h}{2(2+h)}}{h}
= \lim_{h \to 0} \frac{2 - (2+h)}{2(2+h)h} \\
&= \lim_{h \to 0} \frac{-h}{2(2+h)h}
= \lim_{h \to 0} \frac{-1}{2(2+h)} = -\frac{1}{4}.
\end{aligned}
$$

With slope $-\frac{1}{4}$ through $(2, \frac{1}{2})$, the tangent line is

$$y - \frac{1}{2} = -\frac{1}{4}(x - 2),$$

or equivalently $y = 1 - \frac{1}{4}x$.
