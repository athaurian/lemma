---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 13
question_label: "Example 4 (Section 12.5)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 47)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

For the paraboloid $z = x^2/4 + y^2$, find the equation of its level curve that passes through the point $P(2,1)$ and sketch it. Find the gradient vector of the paraboloid at $P$, and draw the gradient with its initial point at $P$.

## Hint

The level curve through $P$ is the curve $z = f(2,1)$. The gradient at $P$ is perpendicular to that level curve.

## Solution

The level curve of the paraboloid that corresponds to the plane $z = k$ has the equation $x^2/4 + y^2 = k$. Substituting $(2,1)$ for $(x,y)$ gives $k = 2$. Thus the level curve through $P$ is the ellipse

$$\frac{x^2}{8} + \frac{y^2}{2} = 1,$$

with semi-axes $2\sqrt{2}$ along the $x$-direction and $\sqrt{2}$ along the $y$-direction.

Next let $f(x,y) = x^2/4 + y^2$. Since $f_x(x,y) = x/2$ and $f_y(x,y) = 2y$, the gradient of the paraboloid at $P(2,1)$ is

$$\nabla f(2,1) = f_x(2,1)\mathbf{i} + f_y(2,1)\mathbf{j} = \mathbf{i} + 2\mathbf{j}.$$

The level curve and the gradient at $P$ are shown below.

![Ellipse x^2/8 + y^2/2 = 1 through P(2,1), with the gradient vector i + 2j drawn from P](/diagrams/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q13-fig1.svg)
