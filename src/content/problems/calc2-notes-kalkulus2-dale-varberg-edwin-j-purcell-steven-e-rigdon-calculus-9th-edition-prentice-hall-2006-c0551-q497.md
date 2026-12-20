---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q497"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 44
question_label: "11.5 Exercise 44"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q497.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

44. Consider the motion of a particle along a helix given by $\mathbf{r}(t) = \sin t\,\mathbf{i} + \cos t\,\mathbf{j} + (t^2 - 3t + 2)\mathbf{k}$, where the $\mathbf{k}$ component measures the height in meters above the ground and $t \ge 0$.

(a) Does the particle ever move downward?

(b) Does the particle ever stop moving?

(c) At what times does it reach a position $12$ meters above the ground?

(d) What is the velocity of the particle when it is $12$ meters above the ground?

## Hint

The height is $z(t) = t^2 - 3t + 2$, so the vertical velocity is $2t - 3$.

## Solution

(a) $z'(t) = 2t - 3 < 0$ for $0 \le t < 3/2$, so the particle moves downward during that interval.

(b) $\mathbf{v}(t) = \cos t\,\mathbf{i} - \sin t\,\mathbf{j} + (2t - 3)\mathbf{k}$ can never be $\mathbf{0}$, because $\cos^2 t + \sin^2 t = 1 \ne 0$. It never stops.

(c) $t^2 - 3t + 2 = 12$ gives $t^2 - 3t - 10 = 0$, so $t = 5$ (the root $t = -2$ is excluded).

(d) At $t = 5$:

$$\mathbf{v}(5) = \cos 5\,\mathbf{i} - \sin 5\,\mathbf{j} + 7\mathbf{k}.$$