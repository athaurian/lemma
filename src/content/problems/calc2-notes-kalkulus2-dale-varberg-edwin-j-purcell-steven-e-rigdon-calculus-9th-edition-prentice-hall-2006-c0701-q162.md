---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q162"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "13.8 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q162.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Volume of the solid bounded above by the plane $z = y + 4$, below by the $xy$-plane, and laterally by the right circular cylinder having radius $4$ and whose axis is the $z$-axis.

## Hint

In cylindrical coordinates the roof is $z = r\sin\theta + 4$. The $\sin\theta$ term integrates to zero over a full turn.

## Solution

The cylinder is $0 \le r \le 4$ and the roof is $z = r\sin\theta + 4 \ge 0$ on it:

$$V = \int_0^{2\pi}\int_0^4\int_0^{r\sin\theta+4} r\,dz\,dr\,d\theta = \int_0^{2\pi}\int_0^4 (r^2\sin\theta + 4r)\,dr\,d\theta.$$

The $\sin\theta$ term contributes $\left(\frac{64}{3}\right)\int_0^{2\pi}\sin\theta\,d\theta = 0$, so

$$V = \int_0^{2\pi} 32\,d\theta = \boxed{64\pi}.$$
