---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q264"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 28
question_label: "11.10 Sample Test 28"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q264.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that an object is moving so that its position vector at time $t$ is $\mathbf{r}(t) = e^t\,\mathbf{i}+e^{-t}\,\mathbf{j}+2t\,\mathbf{k}$. Find $\mathbf{v}(t)$, $\mathbf{a}(t)$, and $\kappa(t)$ at $t = \ln 2$.

## Hint

Compute the derivatives, evaluate at $t=\ln 2$ (where $e^t = 2$), then use $\kappa = |\mathbf{v}\times\mathbf{a}|/|\mathbf{v}|^3$.

## Solution

$\mathbf{v}(t) = e^t\,\mathbf{i}-e^{-t}\,\mathbf{j}+2\,\mathbf{k}$ and $\mathbf{a}(t) = e^t\,\mathbf{i}+e^{-t}\,\mathbf{j}$.

At $t = \ln 2$: $\mathbf{v} = (2,-1/2,2)$, $|\mathbf{v}| = \sqrt{33}/2$, $\mathbf{a} = (2,1/2,0)$ and

$$\mathbf{v}\times\mathbf{a} = (-1,4,2), \qquad |\mathbf{v}\times\mathbf{a}| = \sqrt{21}.$$

Hence

$$\kappa = \frac{\sqrt{21}}{(\sqrt{33}/2)^3} = \frac{8\sqrt{77}}{363} \approx 0.193.$$
