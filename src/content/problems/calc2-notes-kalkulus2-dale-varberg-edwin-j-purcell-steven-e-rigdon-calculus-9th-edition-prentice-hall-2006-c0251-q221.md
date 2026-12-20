---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 24
question_label: "4.7 Concepts Test 24"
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
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $F(x)$ is an antiderivative of $f(x)$, then $F(5x)$ is an antiderivative of $f(5x)$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Differentiate $F(5x)$ with the chain rule.

## Solution

**False.** By the chain rule,
$$\frac{d}{dx}F(5x) = 5F'(5x) = 5f(5x),$$
which differs from $f(5x)$ by the factor $5$. For example, with $f(x) = 1$ and $F(x) = x$, the function $F(5x) = 5x$ is not an antiderivative of $1$.
