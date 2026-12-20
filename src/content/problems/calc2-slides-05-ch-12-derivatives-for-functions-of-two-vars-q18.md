---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q18"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 18
question_label: "Example 1 (Section 12.7)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 59)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the equation of the tangent plane (Figure 3) to $z = x^2 + y^2$ at the point $(1,1,2)$.

## Hint

For $z = f(x,y)$ the tangent plane at $(x_0,y_0,z_0)$ is $z - z_0 = f_x(x_0,y_0)(x-x_0) + f_y(x_0,y_0)(y-y_0)$.

## Solution

Let $f(x,y) = x^2 + y^2$, and note that $\nabla f(x,y) = 2x\mathbf{i} + 2y\mathbf{j}$. Thus $\nabla f(1,1) = 2\mathbf{i} + 2\mathbf{j}$, and the required equation is

$$z - 2 = 2(x-1) + 2(y-1),$$

or

$$2x + 2y - z = 2.$$

$$\boxed{2x + 2y - z = 2}$$
