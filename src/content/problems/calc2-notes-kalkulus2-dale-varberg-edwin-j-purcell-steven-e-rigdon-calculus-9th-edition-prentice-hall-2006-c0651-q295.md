---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q295"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 295
question_label: "13.1 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Use the comparison property of double integrals to show that if $f(x,y)\ge 0$ on $R$ then $\displaystyle\iint_{R}f(x,y)\,dA\ge 0$.

## Hint

Approximate by Riemann sums, or apply the comparison property with $g=0$.

## Solution

Every Riemann sum for $f$ over a partition of $R$ has the form
$$\sum_{k}f(\bar x_k,\bar y_k)\,\Delta A_k,$$
and each term is nonnegative because $f\ge 0$ and $\Delta A_k>0$. Hence every Riemann sum is $\ge 0$, and so is its limit:
$$\iint_{R}f(x,y)\,dA=\lim_{|P|\to 0}\sum_{k}f(\bar x_k,\bar y_k)\,\Delta A_k\ge 0.$$
Equivalently, apply the comparison property to $f\ge g=0$, since $\iint_R 0\,dA=0$.
