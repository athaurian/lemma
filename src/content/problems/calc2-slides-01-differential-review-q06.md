---
id: "calc2-slides-01-differential-review-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 6
question_label: "Example 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find $\frac{d}{dx} \frac{1}{(2x - 1)^{3}}$.

## Hint

Rewrite the quotient as a negative power, then apply the chain rule.

## Solution

$$
\frac{d}{dx} \frac{1}{(2x - 1)^{3}}
= \frac{d}{dx} (2x - 1)^{-3}
= -3(2x - 1)^{-4} \cdot \frac{d}{dx}(2x - 1)
= -\frac{6}{(2x - 1)^{4}}.
$$
