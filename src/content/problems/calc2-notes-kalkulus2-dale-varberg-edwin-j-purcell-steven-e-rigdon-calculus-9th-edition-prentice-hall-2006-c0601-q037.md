---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 5
question_label: "11.7 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q037.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, sketch the curve over the indicated domain for $t$. Find $\mathbf{v}$, $\mathbf{a}$, $\mathbf{T}$, and $\kappa$ at the point where $t = t_1$.

$$\mathbf{r}(t) = \frac{t^2}{8}\,\mathbf{i} + 5\cos t\,\mathbf{j} + 5\sin t\,\mathbf{k}, \quad 0 \le t \le 4\pi, \quad t_1 = \pi$$

## Hint

The derivatives are $\mathbf{v} = (t/4,-5\sin t,5\cos t)$ and $\mathbf{a} = (1/4,-5\cos t,-5\sin t)$.

## Solution

At $t_1 = \pi$:

$$\mathbf{v} = \left(\tfrac{\pi}{4},0,-5\right), \quad \mathbf{a} = \left(\tfrac{1}{4},5,0\right), \quad \mathbf{v}\times\mathbf{a} = \left(25,-\tfrac{5}{4},\tfrac{5\pi}{4}\right).$$

Hence $|\mathbf{v}| = \frac{1}{4}\sqrt{\pi^2+400}$ and $|\mathbf{v}\times\mathbf{a}| = \frac{5}{4}\sqrt{401+\pi^2}$, so

$$\mathbf{T} = \frac{(\pi,0,-20)}{\sqrt{\pi^2+400}}, \qquad \kappa = \frac{80\sqrt{401+\pi^2}}{(\pi^2+400)^{3/2}}.$$
