---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q375"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q375.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-22, find $D_x y$ (see Examples 1 and 2).

$e^{x+y} = 4 + x + y$

## Hint

Differentiate both sides implicitly with respect to $x$ and collect the terms containing $D_x y$.

## Solution

Differentiating both sides with respect to $x$, with $y' = D_x y$:
$$e^{x+y}(1 + y') = 1 + y'.$$
Bring the terms together:
$$(e^{x+y} - 1)(1 + y') = 0.$$
The original equation gives $e^{x+y} = 4 + x + y$. If $e^{x+y} = 1$ then $4 + x + y = 1$, so $x + y = -3$ and $e^{-3} = 1$, which is false. Hence $e^{x+y} - 1 \ne 0$, so $1 + y' = 0$ and $y' = -1$.

$$\boxed{D_x y = -1}$$

