---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q212"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 6
question_label: "13.10 Concepts Test 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f$ is continuous and nonnegative on $R$ and $f(x_0,y_0) > 0$, where $(x_0,y_0)$ is an interior point of $R$, then $\iint_R f(x,y)\,dA > 0$.

## Hint

Continuity keeps $f$ above a positive threshold on a small disk around the interior point.

## Solution

Let $c = f(x_0,y_0) > 0$. Because $f$ is continuous and $(x_0,y_0)$ is interior to $R$, there is a disk $D$ of radius $r>0$ contained in $R$ on which $f(x,y) > c/2$. Then
$$\iint_R f\,dA \ge \iint_D f\,dA \ge \frac{c}{2}\,\pi r^2 > 0.$$
The assertion is **true**.
