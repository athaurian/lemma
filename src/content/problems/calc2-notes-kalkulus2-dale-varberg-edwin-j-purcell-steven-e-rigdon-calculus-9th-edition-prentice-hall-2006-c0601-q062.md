---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q062"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 30
question_label: "11.7 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$\mathbf{r}(t) = \cos^3 t\,\mathbf{i} + \sin^3 t\,\mathbf{k}, \quad t_1 = \pi/2$$

## Hint

Compute $\mathbf{r}'(\pi/2)$ first. If it vanishes, the curve has a cusp there and $\mathbf{T}$, $\mathbf{N}$, $\mathbf{B}$ do not exist.

## Solution

$$\mathbf{v}(t) = -3\cos^2 t\sin t\,\mathbf{i} + 3\sin^2 t\cos t\,\mathbf{k}, \qquad \mathbf{v}\left(\tfrac{\pi}{2}\right) = \mathbf{0}.$$

Since the velocity vanishes at $t = \pi/2$, the point $(0,0,1)$ is a cusp of the astroid and $\mathbf{T}$, $\mathbf{N}$, $\mathbf{B}$, and $\kappa$ are undefined there.

For completeness, the limiting behavior is instructive. With $h = t-\pi/2$, $\mathbf{v} \approx (-3h^2, 0, -3h)$, so the tangent direction tends to $-\mathbf{k}$ for $h > 0$ and to $\mathbf{k}$ for $h < 0$. Also $\mathbf{a}(t) = (6\cos t\sin^2 t - 3\cos^3 t)\,\mathbf{i} + (6\sin t\cos^2 t - 3\sin^3 t)\,\mathbf{k}$ gives $\mathbf{v}\times\mathbf{a} \approx (0,-27h^2,0)$, hence

$$\kappa = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|^3} \approx \frac{27h^2}{27|h|^3} = \frac{1}{|h|} \to \infty.$$

So the curvature is unbounded at the cusp and the Frenet frame has no limit as a frame.
