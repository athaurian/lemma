---
id: "calc1-notes-varberg-calculus-c0366-q36"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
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
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q36.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes: []
references:
  - kind: figure
    label: Figure 22
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363

---

## Problem

Approximate the centroid of the lamina shown in Figure 22. All measurements are in centimeters, and the horizontal measurements occur 5 centimeters apart.

![Figure 22: lamina 40 cm tall with a straight left edge and widths 5, 6.5, 8, 9, 10, 10.5, 10.5, 10, and 8 cm at 5 cm intervals from the top to the bottom](/diagrams/calc1-notes-varberg-calculus-c0366-q36-fig1.svg)

The lamina is 40 cm tall and its left edge is straight. The widths, 5 cm apart from the top edge to the bottom edge, are 5, 6.5, 8, 9, 10, 10.5, 10.5, 10, and 8 cm.

## Hint

Divide the lamina into eight horizontal strips 5 cm tall and apply the trapezoid rule with the widths at the strip boundaries.

## Solution

Measure $y$ upward from the bottom edge and $x$ from the straight left edge. From Figure 22 the width at each 5 cm level is:

| $y$ (cm) | 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $w(y)$ (cm) | 8 | 10 | 10.5 | 10.5 | 10 | 9 | 8 | 6.5 | 5 |

A strip of height $h = 5$ between levels $y_i$ and $y_{i+1}$ is a trapezoid with parallel vertical sides $w_i$ and $w_{i+1}$. Its area is
$$A_i = \frac{h\,(w_i + w_{i+1})}{2},$$
its centroid is $\bar y_i = y_i + \dfrac{h\,(w_i + 2w_{i+1})}{3(w_i + w_{i+1})}$ above its lower edge, and its centroid is $\bar x_i = \dfrac{w_i^2 + w_i w_{i+1} + w_{i+1}^2}{3(w_i + w_{i+1})}$ from the left edge. The eight strips have these areas and centroids:

| strip | $y$ range | $A_i$ | $\bar y_i$ | $\bar x_i$ |
| --- | --- | --- | --- | --- |
| 1 | 0-5 | 45 | 2.593 | 4.519 |
| 2 | 5-10 | 51.25 | 7.520 | 5.126 |
| 3 | 10-15 | 52.5 | 12.5 | 5.25 |
| 4 | 15-20 | 51.25 | 17.480 | 5.126 |
| 5 | 20-25 | 47.5 | 22.456 | 4.754 |
| 6 | 25-30 | 42.5 | 27.451 | 4.255 |
| 7 | 30-35 | 36.25 | 32.414 | 3.638 |
| 8 | 35-40 | 28.75 | 37.391 | 2.891 |

Summing the columns, the total area is $A = \sum A_i = 355$ cm$^2$ with moments $\sum A_i \bar y_i = \frac{13075}{2}$ and $\sum A_i \bar x_i = \frac{39025}{24}$, so
$$\bar y \approx \frac{\sum A_i \bar y_i}{\sum A_i} = \frac{2615}{142} \approx 18.4 \text{ cm}, \qquad \bar x \approx \frac{\sum A_i \bar x_i}{\sum A_i} = \frac{7805}{1704} \approx 4.6 \text{ cm}.$$
The centroid is about $\boxed{(\bar x, \bar y) \approx (4.6,\ 18.4)}$ cm from the lower left corner. This is an approximation, since the widths are known only at 5 cm intervals and the sketch is not exact.
