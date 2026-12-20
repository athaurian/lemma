---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q026"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 26
question_label: "11.6 Exercise 26"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q026.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the equation of the plane perpendicular to the curve

$$\mathbf{r}(t) = t\sin t\,\mathbf{i} + 3t\,\mathbf{j} + 2t\cos t\,\mathbf{k}$$

at $t = \pi/2$.

## Hint

Normal is $\mathbf{r}'(\pi/2)$. Use the product rule on each component.

## Solution

At $t = \pi/2$,

$$\mathbf{r}\left(\tfrac{\pi}{2}\right) = \tfrac{\pi}{2}\,\mathbf{i} + \tfrac{3\pi}{2}\,\mathbf{j} + 0\,\mathbf{k}.$$

The tangent vector is

$$\mathbf{r}'(t) = (\sin t + t\cos t)\,\mathbf{i} + 3\,\mathbf{j} + (2\cos t - 2t\sin t)\,\mathbf{k},$$

which at $t = \pi/2$ equals $\mathbf{i} + 3\,\mathbf{j} - \pi\,\mathbf{k}$. Thus

$$\left(x-\tfrac{\pi}{2}\right) + 3\left(y-\tfrac{3\pi}{2}\right) - \pi z = 0,$$

that is,

$$x + 3y - \pi z = 5\pi.$$
