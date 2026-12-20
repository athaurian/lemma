---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 9
question_label: "Example 1 (Section 12.4)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Show that $f(x,y) = xe^y + x^2y$ is differentiable everywhere and calculate its gradient. Then find the equation of the tangent plane at $(2,0)$.

## Hint

Continuous partial derivatives imply differentiability. The tangent plane at a point $\mathbf{p}_0$ is $z = f(\mathbf{p}_0) + \nabla f(\mathbf{p}_0)\cdot(\mathbf{p} - \mathbf{p}_0)$.

## Solution

We note first that

$$\frac{\partial f}{\partial x} = e^y + 2xy \qquad \text{and} \qquad \frac{\partial f}{\partial y} = xe^y + x^2.$$

Both of these functions are continuous everywhere, so by Theorem A, $f$ is differentiable everywhere. The gradient is

$$\nabla f(x,y) = (e^y + 2xy)\mathbf{i} + (xe^y + x^2)\mathbf{j} = \langle e^y + 2xy,\ xe^y + x^2\rangle.$$

Thus

$$\nabla f(2,0) = \mathbf{i} + 6\mathbf{j} = \langle 1, 6\rangle,$$

and the equation of the tangent plane is

$$z = f(2,0) + \nabla f(2,0)\cdot\langle x-2, y\rangle = 2 + \langle 1,6\rangle\cdot\langle x-2,y\rangle = 2 + (x-2) + 6y = x + 6y.$$

$$\boxed{\nabla f(x,y) = \langle e^y + 2xy,\ xe^y + x^2\rangle, \qquad z = x + 6y}$$
