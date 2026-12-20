---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 7
question_label: "4.7 Concepts Test 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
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

$$\sum_{i=1}^{n} (a_i + a_{i-1}) = a_0 + a_n + 2\sum_{i=1}^{n-1} a_i.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Expand the sum term by term and count how often each $a_i$ appears.

## Solution

**True.** Expanding,
$$\sum_{i=1}^{n}(a_i + a_{i-1}) = (a_1 + a_0) + (a_2 + a_1) + \cdots + (a_n + a_{n-1}).$$
The endpoints $a_0$ and $a_n$ appear once, while every interior term $a_i$ with $1 \le i \le n-1$ appears twice. Hence the right side is exactly $a_0 + a_n + 2\sum_{i=1}^{n-1} a_i$.
