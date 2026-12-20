---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q370"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 27
question_label: "12.2 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q370.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the slope of the tangent to the curve of intersection of the surface $2z = \sqrt{9x^2+9y^2-36}$ and the plane $y = 1$ at the point $(2,1,\frac{3}{2})$.

## Hint

On $y=1$, differentiate $z$ with respect to $x$.

## Solution

With $y=1$:

$$2z = \sqrt{9x^2-27} \implies z = \tfrac{1}{2}\sqrt{9x^2-27}.$$

Then

$$\frac{dz}{dx} = \frac{1}{2}\cdot\frac{18x}{2\sqrt{9x^2-27}} = \frac{9x}{2\sqrt{9x^2-27}}.$$

At $x=2$: $\frac{dz}{dx} = \frac{18}{2\cdot 3} = 3$. Check: $z = \frac{1}{2}\sqrt{9} = \frac{3}{2}$ ✓.
