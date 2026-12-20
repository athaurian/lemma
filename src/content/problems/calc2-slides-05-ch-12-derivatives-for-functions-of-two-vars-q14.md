---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q14"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 14
question_label: "Example 1 (Section 12.6)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Suppose that $z = x^3y$, where $x = 2t$ and $y = t^2$. Find $dz/dt$.

## Hint

Use the chain rule for a function of $x$ and $y$ composed with $x(t)$ and $y(t)$: $\dfrac{dz}{dt} = \dfrac{\partial z}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial z}{\partial y}\dfrac{dy}{dt}$.

## Solution

$$\frac{dz}{dt} = \frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt} = (3x^2y)(2) + (x^3)(2t).$$

Substituting $x = 2t$ and $y = t^2$:

$$\frac{dz}{dt} = 6(2t)^2(t^2) + 2(2t)^3(t) = 24t^4 + 16t^4 = 40t^4.$$

As a check, substituting first gives $z = (2t)^3t^2 = 8t^5$, whose derivative is $40t^4$.

$$\boxed{\frac{dz}{dt} = 40t^4}$$
