---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q438"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 10
question_label: "12.4 Exercise 10"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q438.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the gradient $\nabla f$.

$$f(x,y,z) = xz\ln(x+y+z)$$

## Hint

Product rule, with $\frac{\partial}{\partial x}\ln(x+y+z) = \frac{1}{x+y+z}$.

## Solution

$$\nabla f = \left(z\ln(x+y+z)+\frac{xz}{x+y+z}\right)\mathbf{i} + \frac{xz}{x+y+z}\,\mathbf{j} + \left(x\ln(x+y+z)+\frac{xz}{x+y+z}\right)\mathbf{k}.$$
