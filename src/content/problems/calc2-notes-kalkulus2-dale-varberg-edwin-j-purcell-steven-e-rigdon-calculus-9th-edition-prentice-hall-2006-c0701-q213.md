---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q213"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.10 Concepts Test 7"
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
correct_choice: "F"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\iint_R f(x,y)\,dA \le \iint_R g(x,y)\,dA$, then $f(x,y) \le g(x,y)$ on $R$.

## Hint

Look for a counterexample on the unit square $R = [0,1]\times[0,1]$.

## Solution

Take $R = [0,1]\times[0,1]$, $f(x,y) = 0$ and $g(x,y) = x - \frac{1}{2}$. Then
$$\iint_R f\,dA = 0 = \iint_R g\,dA,$$
but $g(0,0) = -\frac{1}{2} < 0 = f(0,0)$, so $f\le g$ fails on $R$. An inequality between integrals does not imply a pointwise inequality. The assertion is **false**.
