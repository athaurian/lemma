---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps118"
question_number: 23
question_label: "11.8 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 617 / book p. 608)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the general equation of a central ellipsoid that is symmetric with respect to the following:

(a) origin

(b) $x$-axis

(c) $xy$-plane

## Hint

Start from the general central quadric $Ax^2+By^2+Cz^2+Dxy+Exz+Fyz = 1$ and discard the terms that change sign under the symmetry.

## Solution

A central ellipsoid has equation

$$Ax^2+By^2+Cz^2+Dxy+Exz+Fyz = 1$$

with the quadratic form positive definite.

(a) Origin: the reflection $(x,y,z)\mapsto(-x,-y,-z)$ leaves every second-degree term unchanged, so the general equation is exactly the one above.

(b) $x$-axis: $(x,y,z)\mapsto(x,-y,-z)$ changes the sign of $Dxy$ and $Exz$, so $D = E = 0$ and

$$Ax^2+By^2+Cz^2+Fyz = 1.$$

(c) $xy$-plane: $(x,y,z)\mapsto(x,y,-z)$ changes the sign of $Exz$ and $Fyz$, so $E = F = 0$ and

$$Ax^2+By^2+Cz^2+Dxy = 1.$$
