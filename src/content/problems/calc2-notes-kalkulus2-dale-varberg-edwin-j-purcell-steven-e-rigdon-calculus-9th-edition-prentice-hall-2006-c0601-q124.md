---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps118"
question_number: 25
question_label: "11.8 Exercise 25"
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

Find the general equation of a central hyperboloid of two sheets that is symmetric with respect to the following:

(a) origin

(b) $z$-axis

(c) $yz$-plane

## Hint

Same general form as in Problems 23 and 24, now with two negative eigenvalues.

## Solution

A central hyperboloid of two sheets has equation

$$Ax^2+By^2+Cz^2+Dxy+Exz+Fyz = 1$$

with the quadratic form indefinite and exactly two negative eigenvalues.

(a) Origin: no term changes under $(x,y,z)\mapsto(-x,-y,-z)$, so the same general equation works.

(b) $z$-axis: $(x,y,z)\mapsto(-x,-y,z)$ kills $Exz$ and $Fyz$, leaving

$$Ax^2+By^2+Cz^2+Dxy = 1.$$

(c) $yz$-plane: $(x,y,z)\mapsto(-x,y,z)$ kills $Dxy$ and $Exz$, leaving

$$Ax^2+By^2+Cz^2+Fyz = 1.$$
