---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q369"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 26
question_label: "12.2 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q369.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the slope of the tangent to the curve of intersection of the surface $3z = \sqrt{36-9x^2-4y^2}$ and the plane $x = 1$ at the point $(1,-2,\sqrt{11}/3)$.

## Hint

On $x=1$, differentiate $z$ with respect to $y$.

## Solution

With $x=1$:

$$3z = \sqrt{27-4y^2} \implies z = \tfrac{1}{3}\sqrt{27-4y^2}.$$

Then

$$\frac{dz}{dy} = \frac{1}{3}\cdot\frac{-8y}{2\sqrt{27-4y^2}} = -\frac{4y}{3\sqrt{27-4y^2}}.$$

At $y=-2$: $\frac{dz}{dy} = \frac{8}{3\sqrt{11}}$. Check: $z = \frac{\sqrt{11}}{3}$ ✓.
