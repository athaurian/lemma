---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q242"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-concepts-test"
question_number: 6
question_label: "Concepts Test 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

If $u_1(x)$ and $u_2(x)$ are two solutions to $y'' + a_1y' + a_2y = f(x)$, then $C_1u_1(x) + C_2u_2(x)$ is also a solution.

## Hint

Apply the linear operator $L$ to the combination.

## Solution

False. Since $L(u_1) = L(u_2) = f$, we get $L(C_1u_1 + C_2u_2) = (C_1 + C_2)f$, which equals $f$ only when $C_1 + C_2 = 1$. For example, $u_1 - u_2$ solves the homogeneous equation instead.
