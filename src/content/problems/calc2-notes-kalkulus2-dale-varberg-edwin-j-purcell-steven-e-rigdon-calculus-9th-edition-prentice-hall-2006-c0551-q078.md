---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q078"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 41
question_label: "10.6 Exercise 41"
points: null
language: "en"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q078.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

41. Let $F$ and $F'$ be fixed points with polar coordinates $(a, 0)$ and $(-a, 0)$, respectively. Show that the set of points $P$ satisfying $|PF||PF'| = a^2$ is a lemniscate by finding its polar equation.

## Hint

Use the distance formula in polar coordinates: $|PF|^2 = r^2 + a^2 - 2ar\cos\theta$ and $|PF'|^2 = r^2 + a^2 + 2ar\cos\theta$.

## Solution

For $P = (r, \theta)$,

$$|PF|^2 = r^2 + a^2 - 2ar\cos\theta, \qquad |PF'|^2 = r^2 + a^2 + 2ar\cos\theta.$$

The condition $|PF|^2|PF'|^2 = a^4$ gives

$$(r^2 + a^2)^2 - 4a^2r^2\cos^2\theta = a^4,$$

so $r^4 + 2a^2r^2 - 4a^2r^2\cos^2\theta = 0$, that is, for $r \ne 0$,

$$r^2 = 2a^2(2\cos^2\theta - 1) = 2a^2\cos 2\theta.$$

This is a lemniscate with its axis along the $x$-axis and loops of maximum extent $a\sqrt{2}$ at $\theta = 0, \pi$.