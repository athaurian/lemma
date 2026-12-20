---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q111"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 7
question_label: "Concepts Test 7"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If $\lim_{n \to \infty} (a_n - a_{n+1}) = 0$, then $\lim_{n \to \infty} a_n$ exists and is finite.

## Hint

A sequence can grow without bound while consecutive differences shrink to $0$.

## Solution

False. Take $a_n = \sqrt{n}$. Then
$$a_n - a_{n+1} = \sqrt{n} - \sqrt{n+1} = \frac{-1}{\sqrt{n}+\sqrt{n+1}} \to 0,$$
but $a_n = \sqrt{n} \to \infty$, so $\lim_{n \to \infty} a_n$ is not a finite number. (For $a_n = n$ the difference is $-1$, which does not tend to $0$, so the square root example is the relevant one.)
