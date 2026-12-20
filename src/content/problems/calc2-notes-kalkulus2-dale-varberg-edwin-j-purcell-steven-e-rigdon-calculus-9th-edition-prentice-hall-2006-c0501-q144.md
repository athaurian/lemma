---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 40
question_label: "Concepts Test 40"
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
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

The Maclaurin polynomial of order 16 for $\cos x$ involves only even powers of $x$.

## Hint

The Maclaurin series of $\cos x$ has only even powers.

## Solution

True. The Maclaurin series of $\cos x$ is
$$\cos x = \sum_{k=0}^{\infty}\frac{(-1)^k x^{2k}}{(2k)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots$$
Every term has an even power, so the order-16 Maclaurin polynomial,
$$1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots + \frac{x^{16}}{16!},$$
also involves only even powers of $x$.
