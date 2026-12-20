---
id: "calc2-slides-05-infinite-series-annotated-q25"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 25
question_label: "Example 5 (Section 9.8)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q25.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 67)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Represent $(1-x)^{-2}$ in a Maclaurin series for $-1 < x < 1$.

## Hint

Expand $(1+x)^{-2}$ with the Binomial Series (Theorem D) for $p = -2$, then replace $x$ by $-x$.

## Solution

By the Binomial Series with $p = -2$,

$$(1+x)^{-2} = 1 + (-2)x + \frac{(-2)(-3)}{2!}x^2 + \frac{(-2)(-3)(-4)}{3!}x^3 + \cdots = 1 - 2x + 3x^2 - 4x^3 + \cdots$$

Replacing $x$ by $-x$ gives

$$(1-x)^{-2} = 1 + 2x + 3x^2 + 4x^3 + \cdots = \sum_{n=0}^\infty (n+1)x^n, \qquad -1 < x < 1.$$

This agrees with the result obtained by differentiating the geometric series in Example 1 of Section 9.7.