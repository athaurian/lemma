---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q224"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 27
question_label: "4.7 Concepts Test 27"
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

If $F(x)$ is an antiderivative of $f(x)$, then
$$\int f(v(x))\,dx = F(v(x)) + C.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Differentiate the proposed antiderivative.

## Solution

**False.** By the chain rule,
$$\frac{d}{dx}F(v(x)) = f(v(x))\,v'(x),$$
which equals $f(v(x))$ only when $v'(x) = 1$. The correct rule is $\int f(v(x))v'(x)\,dx = F(v(x)) + C$. Counterexample: $f(u) = 1$, $F(u) = u$, $v(x) = x^2$ gives $\int 1\,dx = x + C$, but $F(v(x)) = x^2 + C$.
