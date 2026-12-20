---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q062"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 1
question_label: "14.5 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q062.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = x^2 + y^2 + z$; $G: z = x + y + 1$, $0 \le x \le 1$, $0 \le y \le 1$

## Hint

For a graph $z = f(x, y)$, $dS = \sqrt{1 + f_x^2 + f_y^2}\,dA$.

## Solution

Here $z_x = z_y = 1$, so $dS = \sqrt{3}\,dA$. On $G$, $z = x + y + 1$, hence
$$\iint_G = \sqrt{3}\int_0^1\int_0^1 (x^2 + y^2 + x + y + 1)\,dy\,dx = \sqrt{3}\left(\frac{1}{3} + \frac{1}{3} + \frac{1}{2} + \frac{1}{2} + 1\right) = \boxed{\frac{8\sqrt{3}}{3}}.
