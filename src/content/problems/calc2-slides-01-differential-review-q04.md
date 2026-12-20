---
id: "calc2-slides-01-differential-review-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 4
question_label: "Example 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

If $y = (2x^{2} - 4x + 1)^{60}$, find $D_x y$.

## Hint

This is a composition: an outer 60th power applied to the inner function $2x^{2} - 4x + 1$. Apply the chain rule.

## Solution

Write $y = u^{60}$ with $u = 2x^{2} - 4x + 1$. Then $D_x y = 60u^{59} \cdot D_x u$, and $D_x u = 4x - 4$. Hence

$$D_x y = 60(2x^{2} - 4x + 1)^{59}(4x - 4).$$
