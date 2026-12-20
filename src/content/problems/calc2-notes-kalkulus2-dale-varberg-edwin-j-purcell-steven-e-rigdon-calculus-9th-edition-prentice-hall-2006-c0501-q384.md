---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q384"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 63
question_label: "10.3 Exercise 63"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $b^2 - 4ac = B^2 - 4AC$ (see Problem 62).

## Hint

Collect the coefficient of $uv$ in the rotated equation and use $a + c = A + C$ from Problem 62.

## Solution

From the substitution in Problem 62, collecting the coefficient of $uv$ gives

$$b = -2A\sin\theta\cos\theta + B(\cos^2\theta - \sin^2\theta) + 2C\sin\theta\cos\theta = B\cos 2\theta - (A-C)\sin 2\theta.$$

Subtracting the formulas for $c$ and $a$ from Problem 62 gives

$$a - c = (A-C)\cos 2\theta + B\sin 2\theta.$$

Squaring and adding, the cross terms cancel and $\cos^2 2\theta + \sin^2 2\theta = 1$:

$$b^2 + (a-c)^2 = B^2 + (A-C)^2.$$

Now

$$b^2 - 4ac = b^2 - (a+c)^2 + (a-c)^2 = b^2 + (a-c)^2 - (a+c)^2.$$

Using the identity above and $a + c = A + C$,

$$b^2 - 4ac = B^2 + (A-C)^2 - (A+C)^2 = B^2 - 4AC.$$
