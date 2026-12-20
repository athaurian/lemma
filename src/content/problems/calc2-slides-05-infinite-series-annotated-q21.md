---
id: "calc2-slides-05-infinite-series-annotated-q21"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 21
question_label: "Example 2 (Section 9.7)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q21.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 55)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find the power series representation for $\tan^{-1} x$.

## Hint

Write $\tan^{-1} x = \int_0^x \frac{dt}{1+t^2}$, expand the integrand as a geometric series in $-t^2$, and integrate term by term.

## Solution

Recall that

$$\tan^{-1} x = \int_0^x \frac{dt}{1+t^2}.$$

From the geometric series for $\frac{1}{1-x}$, with $x$ replaced by $-t^2$, we get

$$\frac{1}{1+t^2} = 1 - t^2 + t^4 - t^6 + \cdots, \qquad -1 < t < 1.$$

Hence

$$\tan^{-1} x = \int_0^x (1 - t^2 + t^4 - t^6 + \cdots)\,dt,$$

that is,

$$\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \cdots, \qquad -1 < x < 1.$$

By the note in the margin, the identity is also valid at $x = \pm 1$, where the series converges to $\pm \frac{\pi}{4}$.