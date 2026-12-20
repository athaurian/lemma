---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q23"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 23
question_label: "Example 1 (Section 12.9)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 73)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

What is the greatest area that a rectangle can have if the length of its diagonal is $2$?

## Hint

For sides $x$ and $y$, maximize $xy$ subject to $x^2 + y^2 = 4$.

## Solution

Place the rectangle in the first quadrant with two of its sides along the coordinate axes, so the vertex opposite the origin has coordinates $(x,y)$ with $x$ and $y$ positive. The length of its diagonal is $\sqrt{x^2+y^2} = 2$, and its area is $xy$. Thus we maximize $f(x,y) = xy$ subject to the constraint $g(x,y) = x^2+y^2-4 = 0$.

The gradients are

$$\nabla f(x,y) = y\mathbf{i} + x\mathbf{j}, \qquad \nabla g(x,y) = 2x\mathbf{i} + 2y\mathbf{j},$$

so Lagrange's equations are

$$y = 2\lambda x, \qquad x = 2\lambda y, \qquad x^2 + y^2 = 4.$$

Multiplying the first equation by $y$ and the second by $x$ gives $y^2 = 2\lambda xy = x^2$, so $y^2 = x^2$, and with $x,y > 0$ we get $x = y$. Then $2x^2 = 4$, so $x = \sqrt{2}$ and $y = \sqrt{2}$, and $\lambda = \frac{1}{2}$.

The rectangle of greatest area with diagonal $2$ is the square with sides of length $\sqrt{2}$, and its area is $\boxed{2}$. The same bound follows from $2xy \le x^2 + y^2 = 4$, with equality exactly when $x = y$.
