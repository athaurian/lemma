---
id: "calc1-notes-varberg-calculus-c0366-q37"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 37
question_label: "6.6 Exercise 37"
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
references:
  - kind: problem
    id: calc1-notes-varberg-calculus-c0366-q36
  - kind: problem
    label: Problem 34
    id: calc1-notes-varberg-calculus-c0366-q34
  - kind: figure
    label: Figure 23
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The back-of-book answer, 7.00 cm above and 0.669 cm right of the hole center, differs in the vertical coordinate from the strip estimate of 8.9 cm above. The cause is unresolved."
  - "The book cites Problem 34, which in this edition is not the lamina. The lamina is Problem 36."

---

## Problem

A hole with radius 2.5 centimeters is drilled in the lamina described in Problem 34. The location of the hole is shown in Figure 23. Find the centroid of the resulting lamina.

![Figure 23: lamina from Figure 22 with a 2.5 cm radius hole centered 4 cm from the left edge and 10 cm above the bottom edge](/diagrams/calc1-notes-varberg-calculus-c0366-q37-fig1.svg)

The hole has radius 2.5 cm, and its center is 4 cm from the straight left edge and 10 cm above the bottom edge.

## Hint

Subtract the hole's moments from the lamina's by treating the hole as a disk of negative mass.

## Solution

From Figure 22 the lamina has area $A = 355$ cm$^2$ and centroid $(\bar x, \bar y) = \left(\frac{7805}{1704}, \frac{2615}{142}\right) \approx (4.580, 18.415)$ cm from the lower left corner, computed strip by strip in Problem 36.

The hole is a disk of radius $2.5$ cm, so its area is $A_h = \pi(2.5)^2 = \frac{25\pi}{4} \approx 19.635$ cm$^2$ and its center is at $(4, 10)$ cm from the lower left corner. Treat the hole as a disk of negative mass. The remaining lamina has area
$$A' = A - A_h = 355 - \frac{25\pi}{4} \approx 335.37 \text{ cm}^2,$$
and centroid
$$\bar x' = \frac{A\bar x - A_h \cdot 4}{A'} = \frac{5(1561 - 24\pi)}{6(284 - 5\pi)} \approx 4.61 \text{ cm}, \qquad \bar y' = \frac{A\bar y - A_h \cdot 10}{A'} = \frac{10(523 - 5\pi)}{284 - 5\pi} \approx 18.91 \text{ cm}.$$
The centroid is about $\boxed{(4.6,\ 18.9)}$ cm from the lower left corner, which is 0.61 cm to the right of the hole center and 8.9 cm above it.

As a cross-check, the answer printed at the back of the book is 7.00 cm above the center of the hole and 0.669 cm to the right of it. The horizontal value agrees with the strip estimate, while the vertical value is about 1.9 cm lower than the estimate above.
