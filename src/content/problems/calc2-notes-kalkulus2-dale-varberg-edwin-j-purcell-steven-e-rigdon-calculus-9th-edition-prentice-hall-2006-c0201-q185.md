---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q185"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 8
question_label: "Sample Test 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q185.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 219)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, a function $f$ and its domain are given. Determine the critical points, evaluate $f$ at these points, and find the (global) maximum and minimum values.

$f(u) = u^2(u - 2)^{1/3}$; $[-1, 3]$

## Hint

Find $f'$, solve $f'(x) = 0$ in the domain, then compare $f$ at the critical points and at the endpoints.

## Solution

$f'(u) = u(u-2)^{-2/3}\left(\frac{7u}{3} - 4\right) = 0$ gives $u = 0$ and $u = \frac{12}{7}$; $f'$ is undefined at $u = 2$, so $u = 2$ is also critical. $f(-1) = -\sqrt[3]{3} \approx -1.44225$, $f(0) = 0$, $f\left(\frac{12}{7}\right) = -\frac{144}{49}\sqrt[3]{\frac27} \approx -1.93554$, $f(2) = 0$, $f(3) = 9$. Comparing these values: maximum $9$ at $u = 3$; minimum $-\frac{144}{49}\sqrt[3]{\frac27}$ at $u = \frac{12}{7}$.
