---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 6
question_label: "4.7 Concepts Test 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $s = -16t^2 + v_0t$ gives the height at time $t$ of a ball thrown straight up from the surface of the earth with velocity $v_0$ at time $t = 0$, then the ball will hit the ground with velocity $-v_0$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Find the nonzero time at which $s = 0$, then evaluate $v = s'$ there.

## Solution

**True.** The ball is on the ground when $s = t(v_0 - 16t) = 0$, that is, at $t = v_0/16$ (besides $t = 0$). The velocity is $v(t) = s'(t) = -32t + v_0$, so
$$v\left(\tfrac{v_0}{16}\right) = -32\cdot\tfrac{v_0}{16} + v_0 = -2v_0 + v_0 = -v_0.$$
