---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q219"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 22
question_label: "4.7 Concepts Test 22"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_0^{2\pi} |\sin x|\,dx = 4\int_0^{\pi/2} \sin x\,dx.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Split $[0,2pi]$ into four quarter periods.

## Solution

**True.** $|\sin x|$ has period $\pi$ and is symmetric about $\pi/2$, so its integral over $[0,2\pi]$ is four times its integral over $[0,\pi/2]$, where $\sin x \ge 0$. Hence
$$\int_0^{2\pi}|\sin x|\,dx = 4\int_0^{\pi/2}\sin x\,dx = 4.$$
