---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q214"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.10 Concepts Test 8"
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

If $f(x,y) \ge 0$ on $R$ and $\iint_R f(x,y)\,dA = 0$, then $f(x,y) = 0$ for all $(x,y)$ in $R$.

## Hint

A single positive value at one point does not change the value of an integral.

## Solution

Take $R = [0,1]\times[0,1]$ and let $f(0,0) = 1$ with $f(x,y) = 0$ elsewhere. Then $f\ge 0$ and $\iint_R f\,dA = 0$, but $f$ is not identically zero. The conclusion does hold when $f$ is continuous, since then $f>0$ somewhere would force a positive integral (as in Concepts Test 6), but continuity is not assumed here. The assertion is **false**.
