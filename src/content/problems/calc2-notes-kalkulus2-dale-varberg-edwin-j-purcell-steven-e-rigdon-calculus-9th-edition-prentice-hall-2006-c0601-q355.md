---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q355"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 12
question_label: "12.2 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q355.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, find all first partial derivatives of each function.

$$F(w,z) = w\sin^{-1}\left(\frac{w}{z}\right)$$

## Hint

Use the product rule in $w$. For $z$, only the $\arcsin$ factor depends on $z$.

## Solution

With $\frac{\partial}{\partial u}\arcsin u = \frac{1}{\sqrt{1-u^2}}$ and $u = w/z$:

$$F_w = \arcsin\frac{w}{z} + \frac{w}{z\sqrt{1-w^2/z^2}}, \qquad F_z = -\frac{w^2}{z^2\sqrt{1-w^2/z^2}}.$$
