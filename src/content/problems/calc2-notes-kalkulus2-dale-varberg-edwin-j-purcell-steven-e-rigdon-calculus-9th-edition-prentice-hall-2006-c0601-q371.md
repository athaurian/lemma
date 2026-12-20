---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q371"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 28
question_label: "12.2 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q371.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the slope of the tangent to the curve of intersection of the cylinder $4z = 5\sqrt{16-x^2}$ and the plane $y = 3$ at the point $(2,3,5\sqrt{3}/2)$.

## Hint

The curve lies in $y=3$. Differentiate $z$ with respect to $x$.

## Solution

With $y=3$:

$$z = \frac{5}{4}\sqrt{16-x^2} \implies \frac{dz}{dx} = \frac{5}{4}\cdot\frac{-2x}{2\sqrt{16-x^2}} = -\frac{5x}{4\sqrt{16-x^2}}.$$

At $x=2$: $\frac{dz}{dx} = -\frac{10}{4\sqrt{12}} = -\frac{5}{4\sqrt{3}} = -\frac{5\sqrt{3}}{12}$. Check: $z = \frac{5}{4}\sqrt{12} = \frac{5\sqrt{3}}{2}$ ✓.
