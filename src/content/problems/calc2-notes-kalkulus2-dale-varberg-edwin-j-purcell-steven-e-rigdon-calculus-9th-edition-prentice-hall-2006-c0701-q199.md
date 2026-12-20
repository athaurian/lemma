---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q199"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "13.9 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q199.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, use a transformation to evaluate the given double integral over the region $R$ which is the triangle with vertices $(1,0)$, $(4,0)$, and $(4,3)$.

$$\iint_R \sqrt{\frac{x+y}{x-y}}\,dA$$

## Hint

Use the same transformation as in Exercise 17, $u = x+y$, $v = x-y$.

## Solution

With $u = x+y$, $v = x-y$ and $|J| = \frac{1}{2}$, the triangle becomes $1 \le v \le 4$, $v \le u \le 8-v$, so

$$\iint_R \sqrt{\frac{x+y}{x-y}}\,dA = \frac{1}{2}\int_1^4\int_v^{8-v} \sqrt{\frac{u}{v}}\,du\,dv = \frac{1}{2}\int_1^4\frac{1}{\sqrt{v}}\cdot\frac{2}{3}\left[(8-v)^{3/2} - v^{3/2}\right]dv.$$

Evaluating the elementary integrals gives

$$= \boxed{-\frac{19\sqrt{7}}{6} - 16\arcsin\frac{\sqrt{2}}{4} + \frac{49}{6} + 4\pi} \approx 6.573.$$
