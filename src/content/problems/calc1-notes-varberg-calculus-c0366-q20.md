---
id: "calc1-notes-varberg-calculus-c0366-q20"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 20
question_label: "6.6 Exercise 20"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 19
    id: calc1-notes-varberg-calculus-c0366-q19
  - kind: figure
    label: Figure 19
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 362

---

## Problem

Repeat Problem 19 for the laminas $R_1$ and $R_2$ shown in Figure 19.

## Hint

Here $R_1$ sits above $R_2$, separated by $y = g(x)$; the same additivity argument applies to the stacked pieces.

## Solution

Figure 19 shows $R_3 = R_1 \cup R_2$ bounded by $y = h(x)$ above and $y = f(x)$ below on $[a,b]$, split by the curve $y = g(x)$: $R_1$ is the part between $g$ and $h$, and $R_2$ the part between $f$ and $g$. For a homogeneous lamina of density $\delta$,
$$
m(R_3) = \delta\int_a^b [h(x) - f(x)]\,dx
= \delta\int_a^b [h(x) - g(x)]\,dx + \delta\int_a^b [g(x) - f(x)]\,dx = m(R_1) + m(R_2),
$$
$$
M_y(R_3) = \delta\int_a^b x[h(x) - f(x)]\,dx = M_y(R_1) + M_y(R_2),
$$
$$
M_x(R_3) = \frac{\delta}{2}\int_a^b [h(x)^2 - f(x)^2]\,dx
= \frac{\delta}{2}\int_a^b [h(x)^2 - g(x)^2]\,dx + \frac{\delta}{2}\int_a^b [g(x)^2 - f(x)^2]\,dx = M_x(R_1) + M_x(R_2),
$$
because the telescoping differences add, and each integral is the corresponding quantity for one piece. This is exactly the statement of Problem 19, verified for the vertical stacking of Figure 19.
