---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 6
question_label: "11.7 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q038.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, sketch the curve over the indicated domain for $t$. Find $\mathbf{v}$, $\mathbf{a}$, $\mathbf{T}$, and $\kappa$ at the point where $t = t_1$.

$$\mathbf{r}(t) = \frac{t^2}{4}\,\mathbf{i} + 2\cos t\,\mathbf{j} + 2\sin t\,\mathbf{k}, \quad 0 \le t \le 4\pi, \quad t_1 = \pi$$

## Hint

Same pattern as the previous problems: differentiate, evaluate at $\pi$, then apply the curvature formula.

## Solution

$\mathbf{v} = (t/2,-2\sin t,2\cos t)$ and $\mathbf{a} = (1/2,-2\cos t,-2\sin t)$. At $t_1 = \pi$:

$$\mathbf{v} = \left(\tfrac{\pi}{2},0,-2\right), \quad \mathbf{a} = \left(\tfrac{1}{2},2,0\right), \quad \mathbf{v}\times\mathbf{a} = (4,-1,\pi).$$

Hence $|\mathbf{v}| = \frac{1}{2}\sqrt{\pi^2+16}$, $|\mathbf{v}\times\mathbf{a}| = \sqrt{17+\pi^2}$, and

$$\mathbf{T} = \frac{(\pi,0,-4)}{\sqrt{\pi^2+16}}, \qquad \kappa = \frac{8\sqrt{17+\pi^2}}{(\pi^2+16)^{3/2}}.$$
