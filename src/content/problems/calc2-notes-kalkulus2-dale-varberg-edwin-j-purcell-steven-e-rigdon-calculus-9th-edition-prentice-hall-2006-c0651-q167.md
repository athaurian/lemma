---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q167"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 167
question_label: "12.9 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q167.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 21"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 673
    excerpt: "Find the three-dimensional vector with length 9, the sum of whose components is a maximum."
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

13. Problem 21

## Hint

This is Problem 21 of Section 12.8: find the vector of length 9 whose component sum is largest. Maximize $x+y+z$ subject to $x^{2}+y^{2}+z^{2}=81$.

## Solution

Maximize $f=x+y+z$ subject to $g=x^{2}+y^{2}+z^{2}-81=0$. Lagrange's equations:
$$1=2\lambda x,\qquad 1=2\lambda y,\qquad 1=2\lambda z,$$
so $x=y=z$. The constraint gives $3x^{2}=81$, hence $x=y=z=3\sqrt3$.

The vector is
$$(3\sqrt3,\ 3\sqrt3,\ 3\sqrt3),$$
and the maximum component sum is $9\sqrt3$.
