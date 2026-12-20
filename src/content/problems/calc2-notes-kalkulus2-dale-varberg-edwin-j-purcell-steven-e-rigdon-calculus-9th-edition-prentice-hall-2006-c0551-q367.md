---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q367"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 41
question_label: "11.3 Exercise 41"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 582)"
rubric_files: []
has_diagram: false
---

## Problem

41. Find two perpendicular vectors $\mathbf{u}$ and $\mathbf{v}$ such that each is also perpendicular to $\mathbf{w} = \langle -4, 2, 5\rangle$.

## Hint

Pick any nonzero $\mathbf{u}$ with $\mathbf{u}\cdot\mathbf{w} = 0$, then take $\mathbf{v} = \mathbf{w}\times\mathbf{u}$.

## Solution

Try $\mathbf{u} = \langle 2, 4, 0\rangle$: indeed $-8 + 8 + 0 = 0$. Then

$$\mathbf{v} = \mathbf{w}\times\mathbf{u} = \langle 2\cdot0 - 5\cdot4,\, 5\cdot2 - (-4)\cdot0,\, -4\cdot4 - 2\cdot2\rangle = \langle -20, 10, -20\rangle,$$

which is parallel to $\langle 2, -1, 2\rangle$. Take

$$\mathbf{u} = \langle 2, 4, 0\rangle, \qquad \mathbf{v} = \langle 2, -1, 2\rangle.$$

Check: $\mathbf{u}\cdot\mathbf{v} = 4 - 4 + 0 = 0$, $\mathbf{u}\cdot\mathbf{w} = -8 + 8 = 0$, $\mathbf{v}\cdot\mathbf{w} = -8 - 2 + 10 = 0$.
