---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 297
question_label: "13.1 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R$ be the rectangle shown in Figure 8. For the indicated partition into 12 equal squares, calculate the smallest and largest Riemann sums for $\displaystyle\iint_{R}\sqrt{x^{2}+y^{2}}\,dA$ and thereby obtain numbers $c$ and $C$ such that
$$c\le\iint_{R}\sqrt{x^{2}+y^{2}}\,dA\le C.$$

## Hint

Figure 8 shows $R=[-2,2]\times[0,3]$ divided into 12 unit squares. On each square the smallest value of the integrand is the distance from the origin to the closest point of the square, and the largest is the distance to the farthest corner.

## Solution

Figure 8 shows $R=[-2,2]\times[0,3]$ partitioned into 12 unit squares ($\Delta A=1$).

On each square, $\sqrt{x^{2}+y^{2}}$ is smallest at the point closest to the origin and largest at the farthest corner. Summing over the squares:

Smallest Riemann sum (using the closest-point distance on each square):
$$c\le 1+0+0+1+\sqrt{2}+1+1+\sqrt{2}+\sqrt{5}+2+2+\sqrt{5}=8+2\sqrt{2}+2\sqrt{5}\approx 15.30.$$

Largest Riemann sum (using the farthest corner):
$C\ge \sqrt{5}+\sqrt{2}+\sqrt{2}+\sqrt{5}+2\sqrt{2}+\sqrt{5}+\sqrt{5}+2\sqrt{2}+\sqrt{13}+\sqrt{10}+\sqrt{10}+\sqrt{13},$
that is
$C=6\sqrt{2}+4\sqrt{5}+2\sqrt{13}+2\sqrt{10}\approx 30.97.$

Therefore
$8+2\sqrt{2}+2\sqrt{5}\le\iint_{R}\sqrt{x^{2}+y^{2}}\,dA\le 6\sqrt{2}+4\sqrt{5}+2\sqrt{13}+2\sqrt{10}.$
