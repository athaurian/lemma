---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q050"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 50
question_label: "12.6 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q050.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

14. If $z=xy+x+y$, $x=r+s+t$, and $y=rst$, find
$$\left.\frac{\partial z}{\partial s}\right|_{r=1,\,s=-1,\,t=2}$$

## Hint

$z_{s}=(y+1)x_{s}+(x+1)y_{s}$ with $x_{s}=1$ and $y_{s}=rt$.

## Solution

By the Chain Rule,
$$\frac{\partial z}{\partial s}=(y+1)(1)+(x+1)(rt).$$
At $r=1$, $s=-1$, $t=2$,
$$x=1-1+2=2,\qquad y=(1)(-1)(2)=-2,\qquad rt=2.$$
Hence
$$\left.\frac{\partial z}{\partial s}\right|_{r=1,\,s=-1,\,t=2}=(-2+1)+(2+1)(2)=-1+6=5.$$