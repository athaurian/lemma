---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q97"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 4
question_label: "3.9 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q97.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, show that the indicated function is a solution of the given differential equation; that is, substitute the indicated function for $y$ to see that it produces an equality.

$$\left(\frac{dy}{dx}\right)^2 + y^2 = 1; \quad y = \sin(x + C) \text{ and } y = \pm 1$$

## Hint

For $y = \sin(x+C)$ use $\cos^2 + \sin^2 = 1$; for $y = \pm1$ note $y' = 0$.

## Solution

For $y = \sin(x+C)$, $\frac{dy}{dx} = \cos(x+C)$, so
$$\left(\frac{dy}{dx}\right)^2 + y^2 = \cos^2(x+C) + \sin^2(x+C) = 1.$$
For $y = \pm1$, $\frac{dy}{dx} = 0$, so
$$0^2 + (\pm1)^2 = 1.$$
All the indicated functions are solutions.
