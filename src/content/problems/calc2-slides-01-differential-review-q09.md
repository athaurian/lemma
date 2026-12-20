---
id: "calc2-slides-01-differential-review-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 01 Differential Review"
paper_slug: "calc2-slides-01-differential-review"
question_number: 9
question_label: "Example 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-01-differential-review-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/01-Differential Review.pdf (pp. 41-43)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

An airplane flying north at 640 miles per hour passes over a certain town at noon. A second airplane going east at 600 miles per hour is directly over the same town 15 minutes later. If the airplanes are flying at the same altitude, how fast will they be separating at 1:15 P.M.?

## Hint

Let $t$ be the number of hours after 12:15 P.M., and let $x$, $y$ be the distances flown since 12:15 by the eastbound and northbound airplanes. The northbound plane started 160 miles north of town, so its distance from town is $y + 160$. Relate $x$, $y$, and the separation $s$ by the Pythagorean theorem, then differentiate with respect to $t$.

## Solution

**Step 1.** At 12:15 P.M. the northbound plane is $640 \cdot \frac{1}{4} = 160$ miles north of town. Let $x$ and $y$ be the distances flown after 12:15 by the eastbound ($x$) and northbound ($y$) planes, and $s$ the distance between them. Then the distances from town are $x$ and $y + 160$.

**Step 2.** Given $\frac{dx}{dt} = 600$ and $\frac{dy}{dt} = 640$ for all $t > 0$. Wanted: $\frac{ds}{dt}$ at $t = 1$ (1:15 P.M.).

**Step 3.** By the Pythagorean theorem,

$$s^{2} = x^{2} + (y + 160)^{2}.$$

**Step 4.** Differentiating implicitly with respect to $t$,

$$
2s\frac{ds}{dt} = 2x\frac{dx}{dt} + 2(y + 160)\frac{dy}{dt},
\quad\text{or}\quad
s\frac{ds}{dt} = x\frac{dx}{dt} + (y + 160)\frac{dy}{dt}.
$$

**Step 5.** At $t = 1$: $x = 600$, $y = 640$, and

$$s = \sqrt{(600)^{2} + (640 + 160)^{2}} = 1000.$$

Substituting,

$$1000\frac{ds}{dt} = (600)(600) + (640 + 160)(640),$$

so $\frac{ds}{dt} = 872$. The airplanes are separating at $872$ miles per hour at 1:15 P.M.
