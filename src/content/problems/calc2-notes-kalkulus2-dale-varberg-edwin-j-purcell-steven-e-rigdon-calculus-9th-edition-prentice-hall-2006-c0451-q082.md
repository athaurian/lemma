---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q082"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "8.5 Concepts Test 12"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $\lim_{x\to a} f(x) = 2$ and $\lim_{x\to a} g(x) = 0$, then $\lim_{x\to a} \frac{f(x)}{|g(x)|} = \infty$. (Assume $g(x) \neq 0$ for $x \neq a$.)

## Hint

The numerator tends to a positive number and the denominator to $0$ through positive values.

## Solution

True. Eventually $f(x) > 1$ (since $f(x) \to 2$) and $|g(x)| > 0$ can be as small as we like. For any $M > 0$, choose $x$ close enough to $a$ so that $f(x) > 1$ and $|g(x)| < 1/M$. Then $\frac{f(x)}{|g(x)|} > M$. Hence the quotient tends to $+\infty$.