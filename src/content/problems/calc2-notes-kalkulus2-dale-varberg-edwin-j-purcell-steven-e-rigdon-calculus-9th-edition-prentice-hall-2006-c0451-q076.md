---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q076"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "8.5 Concepts Test 6"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $\lim_{x\to a} f(x) = 1$ and $\lim_{x\to a} g(x) = \infty$, then $\lim_{x\to a} [f(x)]^{g(x)} = 1$.

## Hint

This is a $1^\infty$ form. Recall that $\lim (1+1/x)^x = e$.

## Solution

False. The form $1^\infty$ is indeterminate. Take $a = \infty$, $f(x) = 1 + 1/x$ and $g(x) = x$. Then

$$\lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x = e \neq 1.$$

In general $\ln [f^g] = g\ln f \approx g(f-1)$, which can have any limit when $g \to \infty$ and $f \to 1$.