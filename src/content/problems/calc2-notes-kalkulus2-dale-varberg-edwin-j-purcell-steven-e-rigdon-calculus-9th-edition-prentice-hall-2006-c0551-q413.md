---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q413"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 87
question_label: "11.3 Exercise 87"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 583)"
rubric_files: []
has_diagram: false
---

## Problem

87. Suppose that the three coordinate planes bounding the first octant are mirrors. A light ray with direction $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$ is reflected successively from the $xy$-plane, the $xz$-plane, and the $yz$-plane. Determine the direction of the ray after each reflection, and state a nice conclusion concerning the final reflected ray.

## Hint

Reflection in a coordinate plane reverses the sign of the normal component.

## Solution

Start with $\langle a, b, c\rangle$.

- Reflection in the $xy$-plane reverses the $z$ component: $\langle a, b, -c\rangle$.
- Then reflection in the $xz$-plane reverses the $y$ component: $\langle a, -b, -c\rangle$.
- Then reflection in the $yz$-plane reverses the $x$ component: $\langle -a, -b, -c\rangle$.

The final direction is $-(a\mathbf{i} + b\mathbf{j} + c\mathbf{k})$, exactly opposite the original. So the ray leaves parallel to the direction it came from, and if it entered through the same corner it retraces its path backward.
