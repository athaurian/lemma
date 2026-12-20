---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q380"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 59
question_label: "10.3 Exercise 59"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the rotation formulas for $u$ and $v$ in terms of $x$ and $y$.

## Hint

The rotation matrix is orthogonal, so its inverse is its transpose.

## Solution

The rotation formulas are

$$x = u\cos\theta - v\sin\theta, \qquad y = u\sin\theta + v\cos\theta.$$

Multiply the first equation by $\cos\theta$ and the second by $\sin\theta$, then add.

$$x\cos\theta + y\sin\theta = u(\cos^2\theta + \sin^2\theta) + v(-\sin\theta\cos\theta + \sin\theta\cos\theta) = u$$

Multiply the first equation by $-\sin\theta$ and the second by $\cos\theta$, then add.

$$-x\sin\theta + y\cos\theta = u(-\sin\theta\cos\theta + \sin\theta\cos\theta) + v(\sin^2\theta + \cos^2\theta) = v$$

Hence

$$u = x\cos\theta + y\sin\theta, \qquad v = -x\sin\theta + y\cos\theta.$$
