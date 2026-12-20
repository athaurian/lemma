---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q258"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 22
question_label: "11.10 Sample Test 22"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q258.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\mathbf{r}'(\pi/2)$, $\mathbf{T}(\pi/2)$, and $\mathbf{r}''(\pi/2)$ if $\mathbf{r}(t) = \langle t\cos t, t\sin t, 2t\rangle$.

## Hint

Differentiate each component. Use $\sin(\pi/2) = 1$ and $\cos(\pi/2) = 0$.

## Solution

$$\mathbf{r}'(t) = \langle \cos t - t\sin t,\ \sin t + t\cos t,\ 2\rangle, \qquad \mathbf{r}''(t) = \langle -2\sin t - t\cos t,\ 2\cos t - t\sin t,\ 0\rangle.$$

At $t = \pi/2$:

$$\mathbf{r}'\left(\tfrac{\pi}{2}\right) = \left\langle -\tfrac{\pi}{2}, 1, 2\right\rangle, \qquad \mathbf{r}''\left(\tfrac{\pi}{2}\right) = \left\langle -2, -\tfrac{\pi}{2}, 0\right\rangle,$$

and

$$\mathbf{T}\left(\tfrac{\pi}{2}\right) = \frac{\langle -\pi/2, 1, 2\rangle}{\sqrt{\pi^2/4+5}}.$$
