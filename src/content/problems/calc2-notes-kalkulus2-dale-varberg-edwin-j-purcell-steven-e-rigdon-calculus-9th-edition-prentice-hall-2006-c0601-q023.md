---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q023"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 23
question_label: "11.6 Exercise 23"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q023.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the symmetric equations of the tangent line to the curve with equation

$$\mathbf{r}(t) = 2\cos t\,\mathbf{i} + 6\sin t\,\mathbf{j} + t\,\mathbf{k}$$

at $t = \pi/3$.

## Hint

The tangent direction is $\mathbf{r}'(t)$. Evaluate both $\mathbf{r}$ and $\mathbf{r}'$ at $t=\pi/3$.

## Solution

At $t = \pi/3$,

$$\mathbf{r}\left(\tfrac{\pi}{3}\right) = 2\cdot\tfrac{1}{2}\,\mathbf{i} + 6\cdot\tfrac{\sqrt{3}}{2}\,\mathbf{j} + \tfrac{\pi}{3}\,\mathbf{k} = \mathbf{i} + 3\sqrt{3}\,\mathbf{j} + \tfrac{\pi}{3}\,\mathbf{k}.$$

Since $\mathbf{r}'(t) = -2\sin t\,\mathbf{i} + 6\cos t\,\mathbf{j} + \mathbf{k}$, at $t=\pi/3$ the direction is $-\sqrt{3}\,\mathbf{i} + 3\,\mathbf{j} + \mathbf{k}$. Thus

$$\frac{x-1}{-\sqrt{3}} = \frac{y-3\sqrt{3}}{3} = \frac{z-\pi/3}{1}.$$
