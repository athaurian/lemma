---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 3
question_label: "Example 2 (Section 12.2)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

If $z = x^2\sin(xy^2)$, find $\partial z/\partial x$ and $\partial z/\partial y$.

## Hint

Use the product rule together with the chain rule, holding the other variable fixed at each step.

## Solution

For $\partial z/\partial x$, hold $y$ constant and apply the product rule to $x^2 \cdot \sin(xy^2)$:

$$\frac{\partial z}{\partial x} = x^2\frac{\partial}{\partial x}\left[\sin(xy^2)\right] + \sin(xy^2)\frac{\partial}{\partial x}\left(x^2\right) = x^2\cos(xy^2)\cdot y^2 + \sin(xy^2)\cdot 2x,$$

that is,

$$\frac{\partial z}{\partial x} = x^2y^2\cos(xy^2) + 2x\sin(xy^2).$$

For $\partial z/\partial y$, hold $x$ constant. Only the inner function $xy^2$ depends on $y$:

$$\frac{\partial z}{\partial y} = x^2\cos(xy^2)\cdot 2xy = 2x^3y\cos(xy^2).$$

$$\boxed{\frac{\partial z}{\partial x} = x^2y^2\cos(xy^2) + 2x\sin(xy^2), \qquad \frac{\partial z}{\partial y} = 2x^3y\cos(xy^2)}$$
