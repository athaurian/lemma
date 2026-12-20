---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q084"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 14
question_label: "8.5 Concepts Test 14"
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

If $f(x) \neq 0$ for $x \neq a$ and $\lim_{x\to a} f(x) = 0$, then $\lim_{x\to a} [1 + f(x)]^{1/f(x)} = e$.

## Hint

This is the standard limit $(1+t)^{1/t} \to e$ as $t \to 0$, with $t = f(x)$.

## Solution

True. Put $t = f(x)$. As $x \to a$, $t \to 0$ with $t \neq 0$, and

$$\lim_{t\to 0}(1+t)^{1/t} = e.$$

Indeed, $\ln(1+t)^{1/t} = \frac{\ln(1+t)}{t} \to 1$ by L'Hôpital, and $e^1 = e$. Since the composition is along $t = f(x)$, the limit is $e$.