---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q195"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "13.9 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q195.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, find the transformation from the $uv$-plane to the $xy$-plane and find the Jacobian. Assume that $x \ge 0$ and $y \ge 0$.

$$u = x^2 - y^2,\ v = x + y$$

## Hint

Use $x - y = \frac{u}{v}$ together with $x + y = v$.

## Solution

Since $x^2 - y^2 = (x-y)(x+y)$ and $x + y = v$, we get $x - y = \frac{u}{v}$. Adding and subtracting with $x + y = v$,

$$x = \frac{1}{2}\left(v + \frac{u}{v}\right), \qquad y = \frac{1}{2}\left(v - \frac{u}{v}\right).$$

The Jacobian is

$$J = \begin{vmatrix} \frac{1}{2v} & \frac{1}{2}\left(1 - \frac{u}{v^2}\right) \\ -\frac{1}{2v} & \frac{1}{2}\left(1 + \frac{u}{v^2}\right) \end{vmatrix} = \frac{1}{4v}\left(1 + \frac{u}{v^2}\right) + \frac{1}{4v}\left(1 - \frac{u}{v^2}\right) = \frac{1}{2v}.$$

So $x = \frac{v^2+u}{2v}$, $y = \frac{v^2-u}{2v}$, with $J = \frac{1}{2v} = \frac{1}{2(x+y)}$.
