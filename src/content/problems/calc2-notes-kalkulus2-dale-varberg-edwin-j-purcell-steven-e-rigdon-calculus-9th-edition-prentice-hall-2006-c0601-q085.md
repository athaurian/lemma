---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q085"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 53
question_label: "11.7 Exercise 53"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q085.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the path for a particle if its position vector is $\mathbf{r} = \sin t\,\mathbf{i} + \sin 2t\,\mathbf{j}$, $0 \le t \le 2\pi$ (you should get a figure eight). Where is the acceleration zero? Where does the acceleration vector point to the origin?

## Hint

$\mathbf{a} = -\sin t\,\mathbf{i} - 4\sin 2t\,\mathbf{j}$. The acceleration points to the origin when it is a negative multiple of $\mathbf{r}$.

## Solution

The path is the Lissajous figure eight $x = \sin t$, $y = \sin 2t$: it passes through the origin at $t = 0, \pi, 2\pi$, with loops in the right half-plane for $0 < t < \pi$ and in the left half-plane for $\pi < t < 2\pi$.

$$\mathbf{a} = -\sin t\,\mathbf{i} - 4\sin 2t\,\mathbf{j} = -\sin t\,\mathbf{i} - 8\sin t\cos t\,\mathbf{j}.$$

The acceleration is zero when $\sin t = 0$, that is at $t = 0, \pi, 2\pi$ (the origin).

It points to the origin when $\mathbf{a} = -\lambda\mathbf{r}$ with $\lambda > 0$: $-\sin t = -\lambda\sin t$ and $-8\sin t\cos t = -\lambda\sin 2t$. For $\sin t \ne 0$ the first gives $\lambda = 1$ and the second gives $\lambda = 4$, unless $\sin 2t = 0$. The remaining possibilities are $\sin 2t = 0$ with $\sin t \ne 0$, that is $t = \pi/2$ or $3\pi/2$. Indeed at $t = \pi/2$, $\mathbf{r} = (1,0)$ and $\mathbf{a} = (-1,0)$, and at $t = 3\pi/2$, $\mathbf{r} = (-1,0)$ and $\mathbf{a} = (1,0)$.
