---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q077"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 7
question_label: "8.5 Concepts Test 7"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $\lim_{x\to a} f(x) = 1$, then $\lim_{n\to\infty} \left\{\lim_{x\to a} [f(x)]^n\right\} = 1$.

## Hint

Evaluate the inner limit first, for each fixed $n$.

## Solution

True. For each fixed positive integer $n$, the power function $t \mapsto t^n$ is continuous at $t = 1$, so

$$\lim_{x\to a} [f(x)]^n = 1^n = 1.$$

The outer expression is therefore the limit of the constant sequence $1, 1, 1, \ldots$, which equals $1$. (The other order of limits, $\lim_{x\to a}\{\lim_{n\to\infty}[f(x)]^n\}$, need not equal $1$, which is why the order matters.)