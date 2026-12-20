---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q071"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "8.5 Concepts Test 1"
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

$\lim_{x\to\infty} \frac{x^{100}}{e^x} = 0$

## Hint

The exponential dominates every polynomial. Compare $e^x$ with a high-degree Taylor term.

## Solution

True. For $x > 0$, the Taylor series gives $e^x \ge \frac{x^{101}}{101!}$, so

$$0 \le \frac{x^{100}}{e^x} \le \frac{x^{100}}{x^{101}/101!} = \frac{101!}{x} \to 0.$$

Equivalently, apply L'Hôpital's Rule $100$ times: the numerator becomes a constant and the denominator stays $e^x$, which tends to $\infty$. Hence the limit is $0$.