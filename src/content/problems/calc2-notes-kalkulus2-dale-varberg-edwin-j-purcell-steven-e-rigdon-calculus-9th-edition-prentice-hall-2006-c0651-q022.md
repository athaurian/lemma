---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 22
question_label: "12.5 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the temperature $T$ at the point $(x,y,z)$ depends only on the distance from the origin. Show that the direction of greatest increase in $T$ is either directly toward the origin or directly away from the origin.

## Hint

Write $T=g(r)$ with $r=\sqrt{x^{2}+y^{2}+z^{2}}$ and compute $\nabla T$.

## Solution

Because $T$ depends only on the distance, there is a function $g$ with $T(x,y,z)=g(r)$, where $r=\sqrt{x^{2}+y^{2}+z^{2}}$. By the chain rule,
$$\nabla T=g'(r)\left(\frac{x}{r},\frac{y}{r},\frac{z}{r}\right).$$

The direction of greatest increase is $\nabla T$, which is a scalar multiple of the unit radial vector $(x,y,z)/r$. If $g'(r)>0$ it points directly away from the origin, and if $g'(r)<0$ it points directly toward the origin. If $g'(r)=0$ there is no direction of increase. In every case the direction is radial, either toward or away from the origin.
