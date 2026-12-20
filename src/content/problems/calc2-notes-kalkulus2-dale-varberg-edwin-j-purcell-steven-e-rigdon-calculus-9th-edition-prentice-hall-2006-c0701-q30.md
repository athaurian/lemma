---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q30"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 30
question_label: "13.4 Exercise 30"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V=\iint_S\sin\sqrt{x^2+y^2}\,dA$ and $W=\iint_S\left|\sin\sqrt{x^2+y^2}\right|dA$, where $S$ is the region inside the circle $x^2+y^2=4\pi^2$.

(a) Without calculation, determine the sign of $V$.

(b) Evaluate $V$.

(c) Evaluate $W$.

## Hint

On $0\le r\le 2\pi$, $\sin r\ge 0$ for $r\le\pi$ and $\sin r<0$ for $\pi<r\le 2\pi$, and the negative annulus has three times the area of the positive disk.

## Solution

(a) On $S$, $0\le r\le 2\pi$. The factor $r$ weights the annulus $\pi<r<2\pi$, where $\sin r<0$, more heavily than the disk $r<\pi$, where $\sin r>0$, since $\int_\pi^{2\pi}r(-\sin r)\,dr=3\pi$ while $\int_0^\pi r\sin r\,dr=\pi$. Hence $V<0$.

(b) $$V = \int_0^{2\pi}\int_0^{2\pi} r\sin r\,dr\,d\theta = 2\pi\left[-r\cos r+\sin r\right]_0^{2\pi} = 2\pi(-2\pi) = \boxed{-4\pi^2}$$

(c) $$W = \int_0^{2\pi}\int_0^{2\pi} r|\sin r|\,dr\,d\theta = 2\pi\left(\int_0^\pi r\sin r\,dr - \int_\pi^{2\pi} r\sin r\,dr\right) = 2\pi(\pi+3\pi) = \boxed{8\pi^2}$$
