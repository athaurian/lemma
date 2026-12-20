---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 10
question_label: "Example 1 (Section 12.5)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 43)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

If $f(x,y) = 4x^2 - xy + 3y^2$, find the directional derivative of $f$ at $(2,-1)$ in the direction of the vector $\mathbf{a} = 4\mathbf{i} + 3\mathbf{j}$.

## Hint

Normalize $\mathbf{a}$ to a unit vector $\mathbf{u}$ and compute $D_{\mathbf{u}}f = \mathbf{u}\cdot\nabla f$.

## Solution

The unit vector in the direction of $\mathbf{a}$ is

$$\mathbf{u} = \frac{\mathbf{a}}{\|\mathbf{a}\|} = \frac{4}{5}\mathbf{i} + \frac{3}{5}\mathbf{j},$$

since $\|\mathbf{a}\| = \sqrt{4^2+3^2} = 5$. Also

$$f_x(x,y) = 8x - y, \qquad f_y(x,y) = -x + 6y,$$

so $f_x(2,-1) = 17$ and $f_y(2,-1) = -8$. Consequently, by Theorem A,

$$D_{\mathbf{u}}f(2,-1) = \left\langle \frac{4}{5}, \frac{3}{5} \right\rangle \cdot \langle 17, -8 \rangle = \frac{4}{5}(17) + \frac{3}{5}(-8) = \frac{44}{5}.$$

$$\boxed{D_{\mathbf{u}}f(2,-1) = \frac{44}{5}}$$
