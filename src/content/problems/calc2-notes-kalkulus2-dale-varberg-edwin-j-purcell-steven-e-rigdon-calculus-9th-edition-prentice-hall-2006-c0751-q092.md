---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q092"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 31
question_label: "14.5 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q092.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
audit_notes:
  - "Problem 31 asks for the total force against the surface (a scalar pressure integral), not a net vector force."
has_diagram: false
---

## Problem

Find the total force against the surface of a tank full of a liquid of weight density $k$ for each tank shape.
(a) Sphere of radius $a$
(b) Hemisphere of radius $a$ with a flat base
(c) Vertical cylinder of radius $a$ and height $h$
Hint: The force against a small patch of area $\Delta G$ is approximately $kd\,\Delta G$, where $d$ is the depth of the water at the patch.

## Hint

Integrate $kd$ over the wetted surface, measuring depth downward from the top.

## Solution

The force is the scalar integral $\iint kd\,dS$ over the wetted surface, where $d$ is the depth.

(a) For the sphere, put the center at the origin and measure $z$ upward, so $d = a - z$. Since $\iint_G z\,dS = 0$ by symmetry,
$$F = k\iint_G (a - z)\,dS = k\,a\cdot 4\pi a^2 = 4\pi k a^3.$$

(b) For the hemisphere with flat base (dome up, base at depth $a$): on the dome $d = a - z$ with $z \ge 0$, so
$$\iint_{\text{dome}} z\,dS = \pi a^3, \qquad \iint_{\text{dome}} (a - z)\,dS = a\cdot 2\pi a^2 - \pi a^3 = \pi a^3.$$
The flat base sits at depth $a$ with area $\pi a^2$, contributing $k\pi a^3$. Hence $F = 2\pi k a^3$.

(c) For the cylinder: the side has depth $d$ running from $0$ to $h$, so
$$F_{\text{side}} = k\int_0^h (h - z)\,2\pi a\,dz = \pi k a h^2.$$
The bottom at depth $h$ contributes $k h\pi a^2$. Hence $F = \pi k a h(h + a)$.
