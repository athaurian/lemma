---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q374"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q374.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-22, find $D_x y$ (see Examples 1 and 2).

$e^{xy} + xy = 2$ Hint: Use implicit differentiation.

## Hint

Differentiate both sides with respect to $x$, remembering that $y$ depends on $x$, and solve for $D_x y$.

## Solution

Differentiate both sides, using the product rule on $xy$:
$$e^{xy}(y + xy') + (y + xy') = 0,$$
where $y' = D_x y$. Factor:
$$(y + xy')(e^{xy} + 1) = 0.$$
Because $e^{xy} + 1 \ge 2 > 0$, the second factor is never zero, so
$$y + xy' = 0 \quad \Rightarrow \quad y' = -\frac{y}{x}.$$

$$\boxed{D_x y = -\frac{y}{x}}$$

