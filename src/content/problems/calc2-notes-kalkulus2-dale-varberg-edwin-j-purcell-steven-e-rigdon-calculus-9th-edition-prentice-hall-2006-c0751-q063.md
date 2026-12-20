---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q063"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 2
question_label: "14.5 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q063.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = x$; $G: x + y + 2z = 4$, $0 \le x \le 1$, $0 \le y \le 1$

## Hint

Solve for $z$ and use $dS = \sqrt{1 + z_x^2 + z_y^2}\,dA$.

## Solution

With $z = (4 - x - y)/2$, $z_x = z_y = -1/2$, so $dS = \sqrt{1 + 1/4 + 1/4}\\,dA = \sqrt{3/2}\\,dA$. Hence
$$\iint_G x\,dS = \sqrt{\frac{3}{2}}\int_0^1\int_0^1 x\,dy\,dx = \sqrt{\frac{3}{2}}\cdot\frac{1}{2} = \boxed{\frac{\sqrt{6}}{4}}.
