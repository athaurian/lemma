---
id: "calc1-notes-varberg-calculus-c0399-q035"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q035.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
references:
  - kind: figure
    label: Figure 9
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 399

---

## Problem

Starting at $(a,0)$, an object is pulled along by a string of length $a$ with the pulling end moving along the positive $y$-axis (Figure 9). The path of the object is a curve called a tractrix and has the property that the string is always tangent to the curve. Set up a differential equation for the curve and solve it.

## Hint

If the object is at $(x,y)$ and the pulling end at $(0,Y)$, then $x^2+(Y-y)^2 = a^2$ and the tangent at $(x,y)$ points along the string.

## Solution

From the string constraint $Y = y+\sqrt{a^2-x^2}$ (the pulling end is above the object). The slope of the curve equals the slope of the string: $\frac{dy}{dx} = \frac{Y-y}{0-x} = -\frac{\sqrt{a^2-x^2}}{x}$, which is the differential equation. Separating variables, $dy = -\frac{\sqrt{a^2-x^2}}{x}\,dx$. With $u = \sqrt{a^2-x^2}$, $x\,dx = -u\,du$ and $\frac{dx}{x} = \frac{-u\,du}{a^2-u^2}$, so $dy = \frac{u^2\,du}{a^2-u^2} = \left(-1+\frac{a^2}{a^2-u^2}\right)du$. Integrating, $y = -u+\frac{a}{2}\ln\frac{a+u}{a-u}+C = \boxed{-\sqrt{a^2-x^2}+a\ln\frac{a+\sqrt{a^2-x^2}}{x}+C}$. The initial condition $y(a) = 0$ gives $C = 0$.
