---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q153"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 4
question_label: "Sample Test Problem 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q153.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Find a function $f$ satisfying
(a) $\nabla f = (2xy + y)\mathbf{i} + (x^2 + x + \cos y)\mathbf{j}$;
(b) $\nabla f = (yz - e^{-x})\mathbf{i} + (xz + e^y)\mathbf{j} + xy\mathbf{k}$.

## Hint

For (a) integrate $2xy + y$ in $x$. For (b) integrate $yz - e^{-x}$ in $x$.

## Solution

(a) Integrating $2xy + y$ in $x$ gives $f = x^2y + xy + g(y)$. Then $f_y = x^2 + x + g'(y) = x^2 + x + \cos y$, so $g = \sin y$ and
$$f = x^2y + xy + \sin y + C.$$

(b) Integrating $yz - e^{-x}$ in $x$ gives $f = xyz + e^{-x} + g(y, z)$. Then $f_y = xz + g_y = xz + e^y$ gives $g_y = e^y$, so $g = e^y + h(z)$; and $f_z = xy + h'(z) = xy$ gives $h = 0$. Hence
$$f = xyz + e^{-x} + e^y + C.$$
