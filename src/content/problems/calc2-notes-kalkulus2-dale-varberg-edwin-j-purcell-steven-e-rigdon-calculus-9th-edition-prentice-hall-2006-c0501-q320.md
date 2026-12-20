---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 76
question_label: "10.2 Exercise 76"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Let $C$ be the curve of intersection of a right circular cylinder and a plane making an angle $\phi$ ($0 < \phi < \pi/2$) with the axis of the cylinder. Show that $C$ is an ellipse.

## Hint

Place the cylinder along the $z$-axis and choose coordinates in the cutting plane. A point of the plane has the form $(x, s\sin\phi, s\cos\phi)$.

## Solution

Let the cylinder be $x^2 + y^2 = r^2$ with axis the $z$-axis, and let the plane make angle $\phi$ with that axis. Choose the $x$-axis in the plane, perpendicular to the $z$-axis, so points of the plane are

$$(x, s\sin\phi, s\cos\phi)$$

for coordinates $(x, s)$ in the plane: the direction $(0, \sin\phi, \cos\phi)$ makes angle $\phi$ with the axis.

A point lies on the cylinder exactly when

$$x^2 + (s\sin\phi)^2 = r^2, \qquad \text{that is, } \frac{x^2}{r^2} + \frac{s^2}{(r/\sin\phi)^2} = 1.$$

This is an ellipse in the $(x, s)$ coordinates of the plane, with semi-axes $r$ and $\frac{r}{\sin\phi}$. The second semi-axis is longer because $0 < \sin\phi < 1$. Hence $C$ is an ellipse.
