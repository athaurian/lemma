---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q441"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 13
question_label: "12.4 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q441.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-14, find the gradient vector of the given function at the given point $\mathbf{p}$. Then find the equation of the tangent plane at $\mathbf{p}$ (see Example 1).

$$f(x,y) = \cos\pi x\sin\pi y+\sin 2\pi y, \quad \mathbf{p} = \left(-1,\tfrac{1}{2}\right)$$

## Hint

$\sin(-\pi) = 0$, $\cos(-\pi) = -1$, $\cos(\pi/2) = 0$, $\cos\pi = -1$.

## Solution

$$f_x = -\pi\sin\pi x\sin\pi y, \qquad f_y = \pi\cos\pi x\cos\pi y+2\pi\cos 2\pi y.$$

At $(-1,\tfrac{1}{2})$: $f_x = 0$ and $f_y = 0+2\pi(-1) = -2\pi$. Also $f\left(-1,\tfrac{1}{2}\right) = -1$. The tangent plane is

$$z = -1 - 2\pi\left(y-\tfrac{1}{2}\right).$$
