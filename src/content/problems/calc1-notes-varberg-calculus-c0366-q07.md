---
id: "calc1-notes-varberg-calculus-c0366-q07"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 7
question_label: "6.6 Exercise 7"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 10
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 361

---

## Problem

Verify the expressions for $\Delta M_y$, $\Delta M_x$, $M_y$, and $M_x$ in the box in Figure 10.

## Hint

A thin vertical strip of a lamina is nearly a rectangle; put its whole mass at its center and integrate.

## Solution

Let the lamina be bounded by $y = f(x)$ above and $y = g(x)$ below on $[a,b]$, with constant density $\delta$, and consider the strip between $x$ and $x + \Delta x$.

Its mass is $\Delta m \approx \delta\,[f(x) - g(x)]\,\Delta x$. The strip is nearly a rectangle of width $\Delta x$ and height $f(x) - g(x)$, whose center is at
$$
\tilde{x} = x + \frac{\Delta x}{2} \approx x, \qquad \tilde{y} = \frac{f(x) + g(x)}{2}.
$$
Concentrating the strip's mass at its center gives
$$
\Delta M_y \approx \tilde{x}\,\Delta m = \delta x\,[f(x) - g(x)]\,\Delta x, \qquad
\Delta M_x \approx \tilde{y}\,\Delta m = \frac{\delta}{2}\,[f(x)^2 - g(x)^2]\,\Delta x.
$$
Summing and letting $\Delta x \to 0$:
$$
M_y = \delta\int_a^b x\,[f(x) - g(x)]\,dx, \qquad M_x = \frac{\delta}{2}\int_a^b [f(x)^2 - g(x)^2]\,dx,
$$
and likewise $m = \delta\int_a^b [f(x) - g(x)]\,dx$. Dividing gives $\bar{x} = M_y/m$ and $\bar{y} = M_x/m$. The last identity uses $\frac{f+g}{2}(f-g) = \frac{f^2-g^2}{2}$, so each strip contributes the area of a trapezoid times its center height, exactly as claimed.
