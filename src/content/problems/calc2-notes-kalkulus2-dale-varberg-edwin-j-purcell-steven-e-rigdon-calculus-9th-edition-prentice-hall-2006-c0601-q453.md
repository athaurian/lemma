---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q453"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 25
question_label: "12.4 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q453.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find all values of $\mathbf{c}$ that satisfy the Mean Value Theorem for Several Variables (see Problem 24) for the function $f(x,y) = 9-x^2-y^2$ where $\mathbf{a} = \langle 0,0\rangle$ and $\mathbf{b} = \langle 2,1\rangle$.

## Hint

Write $\mathbf{c} = t(2,1)$ with $0<t<1$ and solve $f(\mathbf{b})-f(\mathbf{a}) = \nabla f(\mathbf{c})\cdot(\mathbf{b}-\mathbf{a})$.

## Solution

$f(\mathbf{a}) = 9$, $f(\mathbf{b}) = 9-4-1 = 4$, so $f(\mathbf{b})-f(\mathbf{a}) = -5$. Points of the segment are $\mathbf{c} = (2t,t)$ with $0<t<1$, and

$$\nabla f(\mathbf{c})\cdot(\mathbf{b}-\mathbf{a}) = (-4t,-2t)\cdot(2,1) = -10t.$$

Setting this equal to $-5$ gives $t = \tfrac{1}{2}$, so

$$\mathbf{c} = \left(1, \tfrac{1}{2}\right).$$
