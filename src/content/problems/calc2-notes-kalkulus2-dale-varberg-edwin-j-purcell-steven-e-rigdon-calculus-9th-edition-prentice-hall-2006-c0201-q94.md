---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q94"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 1
question_label: "3.9 Exercise 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q94.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, show that the indicated function is a solution of the given differential equation; that is, substitute the indicated function for $y$ to see that it produces an equality.

$$\frac{dy}{dx} + \frac{x}{y} = 0; \quad y = \sqrt{1 - x^2}$$

## Hint

Differentiate $y$ and substitute into the left-hand side.

## Solution

From $y = \sqrt{1-x^2}$,
$$\frac{dy}{dx} = \frac{-x}{\sqrt{1-x^2}} = -\frac{x}{y}.$$
Substituting:
$$\frac{dy}{dx} + \frac{x}{y} = -\frac{x}{y} + \frac{x}{y} = 0,$$
so $y = \sqrt{1-x^2}$ is a solution.
