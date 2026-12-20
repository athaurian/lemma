---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 12
question_label: "Example 3 (Section 12.5)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 45)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Suppose that a bug is located on the hyperbolic paraboloid $z = y^2 - x^2$ at the point $(1,1,0)$, as in Figure 2. In what direction should it move for the steepest climb and what is the slope as it starts out?

## Hint

The steepest ascent direction is the gradient, and its rate is the norm of the gradient.

## Solution

Let $f(x,y) = y^2 - x^2$. Since $f_x(x,y) = -2x$ and $f_y(x,y) = 2y$,

$$\nabla f(1,1) = f_x(1,1)\mathbf{i} + f_y(1,1)\mathbf{j} = -2\mathbf{i} + 2\mathbf{j}.$$

Thus the bug should move from $(1,1,0)$ in the direction $-2\mathbf{i} + 2\mathbf{j}$, where the slope will be

$$\|\nabla f(1,1)\| = \|{-2}\mathbf{i} + 2\mathbf{j}\| = \sqrt{8} = 2\sqrt{2}.$$

$$\boxed{\text{direction } -2\mathbf{i} + 2\mathbf{j}, \qquad \text{slope } 2\sqrt{2}}$$
