---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 8
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
---

## Problem

T1. (a) Solve Archimedes' Cattle Problem using a symbolic algebra program.

(b) The Cattle Problem has a second part in which two additional conditions are imposed. The first of these states that "When the white bulls mingled their number with the black, they stood firm, equal in depth and breadth." This requires that $W + B$ be a square number, that is, 1, 4, 9, 16, 25, and so on. Show that this requires that the values of $k$ in Eq. (4) be restricted as follows:
$$k = 4{,}456{,}749\,r^2, \quad r = 1, 2, 3, \ldots$$
and find the smallest total number of cattle that satisfies this second condition.

Remark The second condition imposed in the second part of the Cattle Problem states that "When the yellow and the dappled bulls were gathered into one herd, they stood in such a manner that their number, beginning from one, grew slowly greater 'til it completed a triangular figure." This requires that the quantity $Y + D$ be a triangular number, that is, a number of the form $1, 1 + 2, 1 + 2 + 3, 1 + 2 + 3 + 4, \ldots$. This final part of the problem was not completely solved until 1965 when all 206,545 digits of the smallest number of cattle that satisfies this condition were found using a computer.

## Hint

The seven equations from section 10.2 are homogeneous, so the solution set is a line through $0$: every solution is $k$ times the primitive vector in Eq. (4). For (b) factor $W + B$ and force every prime in $17{,}826{,}996\,k$ to appear to an even power.

## Solution

(a) The seven equations of the cattle problem (as stated in the text) are
$$\begin{aligned} W &= \left(\tfrac12 + \tfrac13\right)B + Y, & B &= \left(\tfrac14 + \tfrac15\right)D + Y, & D &= \left(\tfrac16 + \tfrac17\right)W + Y, \\ w &= \left(\tfrac13 + \tfrac14\right)(B + b), & b &= \left(\tfrac14 + \tfrac15\right)(D + d), & d &= \left(\tfrac15 + \tfrac16\right)(Y + y), & y &= \left(\tfrac16 + \tfrac17\right)(W + w). \end{aligned}$$
Clearing denominators gives seven homogeneous linear equations in the eight unknowns. The coefficient matrix has rank 7, so the solution set is one-dimensional, and row reduction (or a symbolic algebra program) produces
$$(W, B, Y, D, w, b, y, d) = k\,(10{,}366{,}482,\ 7{,}460{,}514,\ 4{,}149{,}387,\ 7{,}358{,}060,\ 7{,}206{,}360,\ 4{,}893{,}246,\ 5{,}439{,}213,\ 3{,}515{,}820),$$
which is Eq. (4). The smallest positive solution is $k = 1$.

(b) Here
$$W + B = 17{,}826{,}996\,k = 2^2 \cdot 3 \cdot 11 \cdot 29 \cdot 4657 \cdot k.$$
For this to be a perfect square, $k$ must supply each odd prime exponent, so $k = 3 \cdot 11 \cdot 29 \cdot 4657\, r^2 = 4{,}456{,}749\,r^2$. The total number of cattle is
$$(W + B + Y + D + w + b + y + d) = 50{,}389{,}082\,k,$$
so for $r = 1$ the smallest total is
$$50{,}389{,}082 \cdot 4{,}456{,}749 = 224{,}571{,}490{,}814{,}418.$$
(The triangular-number condition on $Y + D$ in the remark leads to the enormous solution with 206,545 digits, far beyond this exercise.)
