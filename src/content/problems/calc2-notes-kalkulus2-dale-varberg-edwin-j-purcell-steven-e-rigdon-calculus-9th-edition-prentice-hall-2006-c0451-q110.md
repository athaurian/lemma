---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 15
question_label: "Sample Test 15"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to0} \left(\frac{1}{\sin x} - \frac{1}{x}\right)$$

## Hint

Combine into one fraction and use $x - \sin x \sim x^3/6$.

## Solution

Combine the fractions:

$$\frac{1}{\sin x} - \frac{1}{x} = \frac{x - \sin x}{x\sin x}.$$

Near $0$, $x - \sin x \sim \frac{x^3}{6}$ and $x\sin x \sim x^2$, so the quotient behaves like $\frac{x^3/6}{x^2} = \frac{x}{6} \to 0$. Hence the limit is $0$. (L'Hôpital twice on $\frac{x-\sin x}{x\sin x}$ gives the same.)