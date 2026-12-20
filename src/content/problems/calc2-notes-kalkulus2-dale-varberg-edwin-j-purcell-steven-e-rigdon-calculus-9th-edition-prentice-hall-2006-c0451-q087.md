---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q087"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 17
question_label: "8.5 Concepts Test 17"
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
correct_choice: "false"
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

If $f(x)$ and $g(x)$ are both differentiable and $\lim_{x\to 0} \frac{f'(x)}{g'(x)} = L$, then $\lim_{x\to 0} \frac{f(x)}{g(x)} = L$.

## Hint

L'Hôpital's Rule also requires an indeterminate form $0/0$ or $\infty/\infty$.

## Solution

False. Take $f(x) = x$ and $g(x) = x+1$. Then $f'(x)/g'(x) = 1 \to 1$, but

$$\lim_{x\to0}\frac{f(x)}{g(x)} = \frac{0}{1} = 0 \neq 1.$$

The hypothesis $\lim f'/g' = L$ alone is not enough: the quotient $f/g$ must be of the form $0/0$ or $\infty/\infty$ for L'Hôpital's conclusion to hold.