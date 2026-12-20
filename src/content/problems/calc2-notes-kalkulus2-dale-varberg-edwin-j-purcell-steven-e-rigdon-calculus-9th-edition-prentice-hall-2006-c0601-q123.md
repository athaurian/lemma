---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps118"
question_number: 24
question_label: "11.8 Exercise 24"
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

Find the general equation of a central hyperboloid of one sheet that is symmetric with respect to the following:

(a) origin

(b) $y$-axis

(c) $xy$-plane

## Hint

The general form is the same as for the ellipsoid, but the quadratic form is indefinite with one negative eigenvalue.

## Solution

A central hyperboloid of one sheet has the general form

$$Ax^2+By^2+Cz^2+Dxy+Exz+Fyz = 1,$$

where the quadratic form is indefinite with exactly one negative eigenvalue.

(a) Origin: all second-degree terms are even, so the graph is automatically symmetric about the origin and no term is forced to vanish.

(b) $y$-axis: $(x,y,z)\mapsto(-x,y,-z)$ kills $Dxy$ and $Fyz$, leaving

$$Ax^2+By^2+Cz^2+Exz = 1.$$

(c) $xy$-plane: $(x,y,z)\mapsto(x,y,-z)$ kills $Exz$ and $Fyz$, leaving

$$Ax^2+By^2+Cz^2+Dxy = 1.$$
