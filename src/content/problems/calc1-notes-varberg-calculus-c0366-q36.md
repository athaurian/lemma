---
id: "calc1-notes-varberg-calculus-c0366-q36"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "other"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 36
question_label: "6.6 Exercise 36"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "Figure 22's width labels could not be reliably paired with the dimension lines; the centroid is therefore not computed."
references:
  - kind: figure
    label: Figure 22
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363

---

## Problem

Approximate the centroid of the lamina shown in Figure 22. All measurements are in centimeters, and the horizontal measurements occur 5 centimeters apart.

[ILLEGIBLE: Varberg Calculus, page 363 - Figure 22 is a 40 cm tall lamina with width labels 5, 6.5, 8, 9, 10, 10.5, 10.5, 10, 10 stacked down the left side and 8 at the base; the labels cannot be reliably paired with the 5 cm dimension lines from the text layer alone.]

## Hint

For vertical strips, $\bar{x} = \frac{\sum \bar{x}_i A_i}{\sum A_i}$ and $\bar{y} = \frac{\sum \bar{y}_i A_i}{\sum A_i}$ over the strips.

## Solution

The figure gives the horizontal width of the lamina at heights spaced 5 cm apart, but the extracted labels cannot be assigned to the individual strips with certainty, so the numerical centroid is not computed here. The method is: divide the lamina into horizontal strips 5 cm tall. For a strip of height $\Delta y$ at height $y$ with width $w(y)$, its area is $w(y)\Delta y$, its centroid is at height $y$ and at horizontal distance $w(y)/2$ from the reference edge. Then
$$
\bar{y} \approx \frac{\sum y_i\,w(y_i)\,\Delta y}{\sum w(y_i)\,\Delta y}, \qquad
\bar{x} \approx \frac{\sum \frac{w(y_i)}{2}\,w(y_i)\,\Delta y}{\sum w(y_i)\,\Delta y},
$$
with the midpoints $y_i$ of the strips. The total height of the lamina is 40 cm.
