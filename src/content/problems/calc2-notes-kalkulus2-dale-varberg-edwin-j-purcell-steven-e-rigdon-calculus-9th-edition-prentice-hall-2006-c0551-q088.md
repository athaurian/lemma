---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q088"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 51
question_label: "10.6 Exercise 51"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 555)"
rubric_files: []
has_diagram: false
---

## Problem

51. Investigate the family of curves given by $r = a + b\cos(n(\theta + \phi))$ where $a$, $b$, and $\phi$ are real numbers and $n$ is a positive integer. As you answer the following questions, be sure that you graph a sufficient number of examples to justify your conclusions.

(a) How are the graphs for $\phi = 0$ related to those for which $\phi \ne 0$?

(b) How does the graph change as $n$ increases?

(c) How do the relative magnitude and sign of $a$ and $b$ change the nature of the graph?

## Hint

Use the periodicity of cosine and rotate the $\phi = 0$ graph.

## Solution

(a) Since $a + b\cos(n(\theta + \phi)) = a + b\cos(n\theta)$ after replacing $\theta$ by $\theta - \phi$, the $\phi \ne 0$ graphs are rotations of the $\phi = 0$ graph by $-\phi$ (clockwise $\phi$). Because of the $n$-fold symmetry, only $\phi \bmod 2\pi/n$ matters.

(b) As $n$ increases, the curve oscillates $n$ times per turn, so the number of petals or lobes grows: $n$ petals when $n$ is odd and $2n$ when $n$ is even (counting the negative-$r$ retracing).

(c) When $|b| > |a|$ the curve passes through the pole and has inner loops. When $|b| = |a|$ the loops shrink to cusps, as in a cardioid for $n = 1$. When $|b| < |a|$ the curve is a rounded oval or dimpled limaçon without loops. Changing the sign of $b$ rotates the pattern by $\pi/n$, since $\cos(n\theta + \pi) = -\cos n\theta$.