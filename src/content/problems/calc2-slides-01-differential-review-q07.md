---
id: "calc2-slides-01-differential-review-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 7
question_label: "Example 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (pp. 33-34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find $dy/dx$ if $4x^{2}y - 3y = x^{3} - 1$.

## Hint

Either solve the equation for $y$ explicitly, or differentiate both sides with respect to $x$ and treat $y$ as a function of $x$.

## Solution

**Method 1 (explicit).** Solve for $y$:

$$y(4x^{2} - 3) = x^{3} - 1 \quad\Longrightarrow\quad y = \frac{x^{3} - 1}{4x^{2} - 3}.$$

By the quotient rule,

$$
\frac{dy}{dx}
= \frac{(4x^{2} - 3)(3x^{2}) - (x^{3} - 1)(8x)}{(4x^{2} - 3)^{2}}
= \frac{12x^{4} - 9x^{2} - 8x^{4} + 8x}{(4x^{2} - 3)^{2}}
= \frac{4x^{4} - 9x^{2} + 8x}{(4x^{2} - 3)^{2}}.
$$

**Method 2 (implicit).** Differentiate both sides, using the product rule on the first term:

$$4x^{2}\frac{dy}{dx} + y \cdot 8x - 3\frac{dy}{dx} = 3x^{2}.$$

Hence

$$
\frac{dy}{dx}(4x^{2} - 3) = 3x^{2} - 8xy
\quad\Longrightarrow\quad
\frac{dy}{dx} = \frac{3x^{2} - 8xy}{4x^{2} - 3}.
$$

The two answers look different because the second one still involves $y$, but substituting $y = \frac{x^{3} - 1}{4x^{2} - 3}$ into it returns the same expression $\frac{4x^{4} - 9x^{2} + 8x}{(4x^{2} - 3)^{2}}$.
