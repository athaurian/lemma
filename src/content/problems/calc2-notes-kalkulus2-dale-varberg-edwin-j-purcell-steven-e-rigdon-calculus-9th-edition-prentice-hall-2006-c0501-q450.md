---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q450"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 60
question_label: "10.4 Exercise 60"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

60. Follow the instructions of Problem 59 for the case $b > a$ (a flanged wheel, as on a train), showing that you get the same parametric equations. Sketch the graph of these equations (called a prolate cycloid) when $a = 6$ and $b = 8$.

## Hint

The derivation in Problem 59 never used $b < a$, so it applies word for word. For the sketch, examine the sign of $dx/dt = a - b\cos t$ when $b > a$.

## Solution

The derivation in Problem 59 only used that the center of the wheel is $C = (at, a)$ and that the vector from $C$ to $P$ has length $b$ and rotates clockwise from the downward direction. Both facts hold when $b > a$ (the point $P$ is then outside the wheel, as the flange of a train wheel extends below the rail), so
$$x = at - b\sin t, \qquad y = a - b\cos t$$
is unchanged.

Sketch for $a = 6$, $b = 8$: now $dx/dt = 6 - 8\cos t$ is negative near $t = 0$, so the point moves backward at the bottom of each turn and the curve makes a loop. It oscillates between $y = a - b = -2$ and $y = a + b = 14$, and each period $2\pi$ advances the curve by $12\pi$. The loops hang below the line $y = 6$ on which the center travels, crossing themselves once per period.
