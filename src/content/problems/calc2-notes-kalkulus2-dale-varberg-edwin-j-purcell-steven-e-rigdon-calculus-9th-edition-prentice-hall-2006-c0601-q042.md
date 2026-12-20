---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q042"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 10
question_label: "11.7 Exercise 10"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q042.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$\mathbf{r}(t) = e^t\,\mathbf{i} + e^t\,\mathbf{j}, \quad t_1 = \ln 2$$

## Hint

The curve is the line $y=x$. Notice that $\mathbf{r}''$ is parallel to $\mathbf{r}'$.

## Solution

$\mathbf{r}' = (e^t,e^t)$ and $\mathbf{r}'' = (e^t,e^t)$ are parallel, so $\mathbf{r}'\times\mathbf{r}'' = \mathbf{0}$ and $\kappa = 0$. At $t_1 = \ln 2$, $\mathbf{r}' = (2,2)$, hence

$$\mathbf{T} = \frac{1}{\sqrt{2}}(\mathbf{i}+\mathbf{j}), \qquad \kappa = 0.$$
