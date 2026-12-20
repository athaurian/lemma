---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q097"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 97
question_label: "12.7 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q097.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

27. Show that a plane tangent at any point of the surface $xyz=k$ forms with the coordinate planes a tetrahedron of fixed volume and find this volume.

## Hint

At $(x_{0},y_{0},z_{0})$ with $x_{0}y_{0}z_{0}=k$, the tangent plane is $y_{0}z_{0}x+x_{0}z_{0}y+x_{0}y_{0}z=3k$. Find its intercepts.

## Solution

At $(x_{0},y_{0},z_{0})$ on $xyz=k$, we have $x_{0}y_{0}z_{0}=k$. For $F=xyz$, the normal is $(y_{0}z_{0},x_{0}z_{0},x_{0}y_{0})$, so the tangent plane is
$$y_{0}z_{0}(x-x_{0})+x_{0}z_{0}(y-y_{0})+x_{0}y_{0}(z-z_{0})=0,$$
that is,
$$y_{0}z_{0}x+x_{0}z_{0}y+x_{0}y_{0}z=3x_{0}y_{0}z_{0}=3k.$$
Its intercepts with the coordinate axes are
$$x=\frac{3k}{y_{0}z_{0}}=3x_{0},\qquad y=3y_{0},\qquad z=3z_{0}.$$
The tetrahedron formed with the coordinate planes has volume
$$V=\frac16(3x_{0})(3y_{0})(3z_{0})=\frac{27}{6}x_{0}y_{0}z_{0}=\frac{9k}{2},$$
which does not depend on the point of tangency.