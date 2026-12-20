---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-concepts-test"
question_number: 209
question_label: "Concepts Test 20"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $f_x(x_0,y_0)$ and $f_y(x_0,y_0)$ both exist, then $f$ is differentiable at $(x_0,y_0)$.

## Hint

Existence of partial derivatives is necessary but not sufficient for differentiability.

## Solution

False. For
$$f(x,y)=\begin{cases}\dfrac{xy}{x^{2}+y^{2}} & (x,y)\ne(0,0)\\ 0 & (x,y)=(0,0),\end{cases}$$
both partial derivatives exist at the origin (they are $0$), but $f$ is not even continuous there, so it cannot be differentiable. Differentiability also requires the function to be well approximated by its tangent plane in every direction.
