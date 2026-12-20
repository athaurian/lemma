---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q067"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 6
question_label: "14.5 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q067.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = y$; $G: z = 4 - y^2$, $0 \le x \le 3$, $0 \le y \le 2$

## Hint

$dS = \sqrt{1 + 4y^2}\,dA$ and $x$ contributes only a factor $3$.

## Solution

Here $z_x = 0$, $z_y = -2y$, so $dS = \sqrt{1 + 4y^2}\,dA$. Therefore
$$\iint_G y\,dS = 3\int_0^2 y\sqrt{1 + 4y^2}\,dy = 3\left[\frac{(1 + 4y^2)^{3/2}}{12}\right]_0^2 = \boxed{\frac{17\sqrt{17} - 1}{4}}.
