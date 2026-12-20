---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q058"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 58
question_label: "12.6 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q058.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, use the method of Example 6a to find $dy/dx$.

22. $ye^{-x}+5x-17=0$

## Hint

Use $dy/dx=-F_{x}/F_{y}$ with $F=ye^{-x}+5x-17$, or solve for $y$ first.

## Solution

With $F=ye^{-x}+5x-17$,
$$F_{x}=-ye^{-x}+5,\qquad F_{y}=e^{-x}.$$
Hence
$$\frac{dy}{dx}=-\frac{5-ye^{-x}}{e^{-x}}=y-5e^{x}.$$
Solving instead gives $y=(17-5x)e^{x}$, whose derivative is $(12-5x)e^{x}=y-5e^{x}$, the same result.