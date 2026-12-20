---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q378"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 57
question_label: "10.3 Exercise 57"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

The graph of $x\cos\alpha + y\sin\alpha = d$ is a line. Show that the perpendicular distance from the origin to this line is $|d|$ by making a rotation of axes through the angle $\alpha$.

## Hint

Rotate through the angle $\alpha$ itself and see what the equation becomes.

## Solution

Rotate the axes through the angle $\alpha$:

$$x = u\cos\alpha - v\sin\alpha, \qquad y = u\sin\alpha + v\cos\alpha.$$

Substitute into the left side.

$$x\cos\alpha + y\sin\alpha = u\cos^2\alpha - v\sin\alpha\cos\alpha + u\sin^2\alpha + v\sin\alpha\cos\alpha = u$$

So in the rotated coordinates the line has equation

$$u = d.$$

This is a line parallel to the $v$-axis at signed distance $d$ from it. The origin has coordinates $u = 0$ and $v = 0$ in both systems, so the perpendicular distance from the origin to the line is $|d|$.
