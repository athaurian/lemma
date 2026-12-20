---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q097"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "Sample Test 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q097.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to0} \frac{\tan 2x}{\sin 3x}$$

## Hint

Multiply and divide by $2x$ and $3x$ to use $\frac{\tan u}{u} \to 1$ and $\frac{\sin u}{u} \to 1$.

## Solution

Write

$$\frac{\tan 2x}{\sin 3x} = \frac{\tan 2x}{2x}\cdot\frac{3x}{\sin 3x}\cdot\frac{2x}{3x}.$$

As $x \to 0$, $\frac{\tan 2x}{2x} \to 1$, $\frac{3x}{\sin 3x} \to 1$, and $\frac{2x}{3x} = \frac{2}{3}$. Hence the limit is $\frac{2}{3}$.