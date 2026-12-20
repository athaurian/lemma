---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 17
question_label: "Example 7 (Section 12.6)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 56)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

If $F(x,y,z) = x^3e^{y+z} - y\sin(x-z) = 0$ defines $z$ implicitly as a function of $x$ and $y$, find $\partial z/\partial x$.

## Hint

For $F(x,y,z) = 0$, $\dfrac{\partial z}{\partial x} = -\dfrac{F_x}{F_z}$.

## Solution

Differentiating $F$ with respect to $x$ (holding $y$ fixed) and with respect to $z$:

$$F_x = 3x^2e^{y+z} - y\cos(x-z), \qquad F_z = x^3e^{y+z} + y\cos(x-z).$$

Therefore

$$\frac{\partial z}{\partial x} = -\frac{F_x}{F_z} = -\frac{3x^2e^{y+z} - y\cos(x-z)}{x^3e^{y+z} + y\cos(x-z)}.$$

$$\boxed{\frac{\partial z}{\partial x} = -\frac{3x^2e^{y+z} - y\cos(x-z)}{x^3e^{y+z} + y\cos(x-z)}}$$
