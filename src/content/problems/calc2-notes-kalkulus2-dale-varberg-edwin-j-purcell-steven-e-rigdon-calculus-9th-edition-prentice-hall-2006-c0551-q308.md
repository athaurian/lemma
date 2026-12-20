---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 18
question_label: "11.2 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

18. Mark pushes on a post in the direction S $30^\circ$ E ($30^\circ$ east of south) with a force of $60$ pounds. Dan pushes on the same post in the direction S $60^\circ$ W with a force of $80$ pounds. What are the magnitude and direction of the resultant force?

## Hint

Resolve both forces into east and north components.

## Solution

Take east positive $x$ and north positive $y$:

$$\mathbf{F}_1 = 60\langle \sin 30^\circ, -\cos 30^\circ\rangle = \langle 30, -30\sqrt3\rangle, \qquad \mathbf{F}_2 = 80\langle -\sin 60^\circ, -\cos 60^\circ\rangle = \langle -40\sqrt3, -40\rangle.$$

The resultant is

$$\mathbf{R} = \langle 30 - 40\sqrt3,\, -30\sqrt3 - 40\rangle \approx \langle -39.28,\, -91.96\rangle.$$

Its magnitude is $\sqrt{39.28^2 + 91.96^2} \approx 100$ pounds, and its direction is south, tilted west by $\arctan(39.28/91.96) \approx 23.1^\circ$. So the resultant is about $100$ pounds in the direction S $23.1^\circ$ W.
