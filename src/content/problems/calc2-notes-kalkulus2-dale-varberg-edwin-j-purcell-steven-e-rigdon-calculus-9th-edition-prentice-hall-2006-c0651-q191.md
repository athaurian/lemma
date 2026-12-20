---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q191"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-concepts-test"
question_number: 191
question_label: "Concepts Test 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

If $f_x(0,0)=f_y(0,0)$, then $f(x,y)$ is continuous at the origin.

## Hint

Existence of partial derivatives says nothing about behavior along other directions.

## Solution

False. Let
$$f(x,y)=\begin{cases}\dfrac{xy}{x^{2}+y^{2}} & (x,y)\ne(0,0)\\ 0 & (x,y)=(0,0).\end{cases}$$
Then $f(x,0)=0$ and $f(0,y)=0$, so $f_x(0,0)=f_y(0,0)=0$. But along $y=x$ the function equals $\frac{1}{2}$ for $x\ne 0$, so it has no limit at the origin. Thus $f$ is not continuous there.
