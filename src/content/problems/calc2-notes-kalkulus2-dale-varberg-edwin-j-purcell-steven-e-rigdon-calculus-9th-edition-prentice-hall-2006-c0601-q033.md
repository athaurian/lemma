---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 1
question_label: "11.7 Exercise 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q033.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, sketch the curve over the indicated domain for $t$. Find $\mathbf{v}$, $\mathbf{a}$, $\mathbf{T}$, and $\kappa$ at the point where $t = t_1$.

$$\mathbf{r}(t) = t\,\mathbf{i} + t^2\,\mathbf{j}, \quad 0 \le t \le 2, \quad t_1 = 1$$

## Hint

$\mathbf{v} = \mathbf{r}'$, $\mathbf{a} = \mathbf{r}''$, $\mathbf{T} = \mathbf{v}/|\mathbf{v}|$ and $\kappa = |\mathbf{v}\times\mathbf{a}|/|\mathbf{v}|^3$.

## Solution

$\mathbf{v}(t) = \mathbf{i} + 2t\,\mathbf{j}$ and $\mathbf{a}(t) = 2\,\mathbf{j}$. At $t_1 = 1$:

$$\mathbf{v} = \mathbf{i} + 2\mathbf{j}, \qquad \mathbf{a} = 2\mathbf{j}, \qquad |\mathbf{v}| = \sqrt{5}.$$

So $\mathbf{T} = \frac{1}{\sqrt{5}}(\mathbf{i}+2\mathbf{j})$ and, since $\mathbf{v}\times\mathbf{a} = 2\,\mathbf{k}$,

$$\kappa = \frac{2}{(\sqrt{5})^3} = \frac{2}{5\sqrt{5}}.$$
