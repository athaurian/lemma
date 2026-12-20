---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q078"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 8
question_label: "8.5 Concepts Test 8"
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

If $\lim_{x\to a} f(x) = 0$ and $\lim_{x\to a} g(x) = \infty$, then $\lim_{x\to a} [f(x)]^{g(x)} = 0$. (Assume $f(x) \ge 0$ for $x \neq a$.)

## Hint

Write $[f(x)]^{g(x)} = e^{g(x)ln f(x)}$ and study the exponent.

## Solution

True. Where $f(x) > 0$, write

$$[f(x)]^{g(x)} = e^{g(x)\ln f(x)}.$$

Since $f(x) \to 0^+$, $\ln f(x) \to -\infty$, and since $g(x) \to \infty$, the product $g(x)\ln f(x) \to -\infty$. Therefore

$$\lim_{x\to a} [f(x)]^{g(x)} = e^{-\infty} = 0.$$

(Where $f(x) = 0$ the power is $0$, which agrees with the limit.) Unlike $1^\infty$ or $0^0$, the form $0^\infty$ is determinate.