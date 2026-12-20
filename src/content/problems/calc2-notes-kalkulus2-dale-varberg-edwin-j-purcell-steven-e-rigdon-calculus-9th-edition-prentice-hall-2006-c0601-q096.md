---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q096"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 64
question_label: "11.7 Exercise 64"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that for a plane curve $\mathbf{N}$ points to the concave side of the curve. Hint: One method is to show that

$$\mathbf{N} = (-\sin\phi\,\mathbf{i} + \cos\phi\,\mathbf{j})\frac{d\phi/ds}{|d\phi/ds|}$$

Then consider the cases $d\phi/ds > 0$ (curve bends to the left) and $d\phi/ds < 0$ (curve bends to the right).

## Hint

Write $\mathbf{T} = \cos\phi\,\mathbf{i} + \sin\phi\,\mathbf{j}$ and differentiate with respect to arclength $s$.

## Solution

With $\mathbf{T} = \cos\phi\,\mathbf{i} + \sin\phi\,\mathbf{j}$,

$$\frac{d\mathbf{T}}{ds} = (-\sin\phi\,\mathbf{i} + \cos\phi\,\mathbf{j})\frac{d\phi}{ds}, \qquad \mathbf{N} = \frac{d\mathbf{T}/ds}{|d\mathbf{T}/ds|} = (-\sin\phi\,\mathbf{i} + \cos\phi\,\mathbf{j})\,\frac{d\phi/ds}{|d\phi/ds|},$$

since $|{-\sin\phi\,\mathbf{i}+\cos\phi\,\mathbf{j}}| = 1$.

If $d\phi/ds > 0$, the angle $\phi$ increases, so $\mathbf{T}$ turns counterclockwise, the curve bends to the left, and the concave side is to the left of the tangent. The vector $(-\sin\phi,\cos\phi)$ is exactly the left normal of $\mathbf{T}$, so $\mathbf{N}$ points to the concave side.

If $d\phi/ds < 0$, $\phi$ decreases, the curve bends to the right, the concave side is to the right, and $\mathbf{N} = (\sin\phi,-\cos\phi)$ is the right normal. In both cases $\mathbf{N}$ points to the concave side.
