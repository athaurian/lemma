---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 11
question_label: "Example 2 (Section 12.5)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 43)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the directional derivative of the function $f(x,y,z) = xy\sin z$ at the point $(1,2,\pi/2)$ in the direction of the vector $\mathbf{a} = \mathbf{i} + 2\mathbf{j} + 2\mathbf{k}$.

## Hint

For a differentiable function, the directional derivative is the dot product of the unit direction vector with the gradient.

## Solution

The unit vector in the direction of $\mathbf{a}$ is

$$\mathbf{u} = \frac{1}{3}\mathbf{i} + \frac{2}{3}\mathbf{j} + \frac{2}{3}\mathbf{k},$$

since $\|\mathbf{a}\| = \sqrt{1+4+4} = 3$. Also

$$f_x(x,y,z) = y\sin z, \qquad f_y(x,y,z) = x\sin z, \qquad f_z(x,y,z) = xy\cos z,$$

so, using $\sin(\pi/2) = 1$ and $\cos(\pi/2) = 0$,

$$f_x(1,2,\pi/2) = 2, \qquad f_y(1,2,\pi/2) = 1, \qquad f_z(1,2,\pi/2) = 0.$$

We conclude that

$$D_{\mathbf{u}}f\left(1,2,\frac{\pi}{2}\right) = \frac{1}{3}(2) + \frac{2}{3}(1) + \frac{2}{3}(0) = \frac{4}{3}.$$

$$\boxed{D_{\mathbf{u}}f\left(1,2,\frac{\pi}{2}\right) = \frac{4}{3}}$$
