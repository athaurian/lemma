---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q24"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 24
question_label: "Example 3 (Section 12.9)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 75)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the minimum of $f(x,y,z) = 3x + 2y + z + 5$ subject to the constraint $g(x,y,z) = 9x^2 + 4y^2 - z = 0$.

## Hint

Solve $\nabla f = \lambda\nabla g$ together with the constraint equation.

## Solution

The gradients are $\nabla f(x,y,z) = 3\mathbf{i} + 2\mathbf{j} + \mathbf{k}$ and $\nabla g(x,y,z) = 18x\mathbf{i} + 8y\mathbf{j} - \mathbf{k}$. Lagrange's method gives the four simultaneous equations

$$3 = 18x\lambda, \qquad 2 = 8y\lambda, \qquad 1 = -\lambda, \qquad 9x^2 + 4y^2 - z = 0.$$

From the third equation $\lambda = -1$. Substituting in the first two gives $x = -\frac{1}{6}$ and $y = -\frac{1}{4}$, and then the constraint gives

$$z = 9\cdot\frac{1}{36} + 4\cdot\frac{1}{16} = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}.$$

Thus the only critical point is $\left(-\frac{1}{6},-\frac{1}{4},\frac{1}{2}\right)$, and

$$f\left(-\frac{1}{6},-\frac{1}{4},\frac{1}{2}\right) = -\frac{1}{2} - \frac{1}{2} + \frac{1}{2} + 5 = \frac{9}{2}.$$

This value is a minimum: on the constraint surface $z = 9x^2 + 4y^2$, so

$$f = 9x^2 + 3x + 4y^2 + 2y + 5 = 9\left(x + \frac{1}{6}\right)^2 + 4\left(y + \frac{1}{4}\right)^2 + \frac{9}{2} \ge \frac{9}{2},$$

with equality exactly at the critical point.

$$\boxed{\min f = \frac{9}{2} \text{ at } \left(-\frac{1}{6},-\frac{1}{4},\frac{1}{2}\right)}$$
