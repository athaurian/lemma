---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 216
question_label: "Sample Test Problem 7"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q216.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $F(x,y)=5x^{3}y^{6}-xy^{7}$, find $\partial^{3}F(x,y)/\partial x\,\partial y^{2}$.

## Hint

Compute $\partial^{2}F/\partial y^{2}$ first, then differentiate with respect to $x$.

## Solution

$$F_{y}=30x^{3}y^{5}-7xy^{6},\qquad F_{yy}=150x^{3}y^{4}-42xy^{5},$$
so
$$\frac{\partial^{3}F}{\partial x\,\partial y^{2}}=450x^{2}y^{4}-42y^{5}.$$
