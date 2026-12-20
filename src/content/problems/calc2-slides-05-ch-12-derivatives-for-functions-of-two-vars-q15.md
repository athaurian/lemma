---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q15"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 15
question_label: "Example 4 (Section 12.6)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 53)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

If $z = 3x^2 - y^2$, where $x = 2s + 7t$ and $y = 5st$, find $\partial z/\partial t$ and express it in terms of $s$ and $t$.

## Hint

Apply the chain rule with $x = x(s,t)$ and $y = y(s,t)$: $\dfrac{\partial z}{\partial t} = \dfrac{\partial z}{\partial x}\dfrac{\partial x}{\partial t} + \dfrac{\partial z}{\partial y}\dfrac{\partial y}{\partial t}$.

## Solution

$$\frac{\partial z}{\partial t} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial t} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial t} = (6x)(7) + (-2y)(5s).$$

Substituting $x = 2s + 7t$ and $y = 5st$:

$$\frac{\partial z}{\partial t} = 42(2s + 7t) - 10s(5st) = 84s + 294t - 50s^2t.$$

Of course, substituting the expressions for $x$ and $y$ into the formula for $z$ and then differentiating with respect to $t$ gives the same answer:

$$z = 3(2s+7t)^2 - (5st)^2 = 12s^2 + 84st + 147t^2 - 25s^2t^2, \qquad \frac{\partial z}{\partial t} = 84s + 294t - 50s^2t.$$

$$\boxed{\frac{\partial z}{\partial t} = 84s + 294t - 50s^2t}$$
