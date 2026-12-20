---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q056"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 44
question_label: "8.4 Exercise 44"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q056.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find $b$ so that $\int_0^b \ln x\,dx = 0$.

## Hint

An antiderivative is $x\ln x - x$, and $x\ln x \to 0$ as $x \to 0^+$.

## Solution

The integrand is unbounded at $0$, and with $x\ln x - x$ as an antiderivative,

$$\int_0^b \ln x\,dx = \left[x\ln x - x\right]_0^b = b\ln b - b,$$

because $x\ln x - x \to 0$ as $x \to 0^+$. Setting this equal to $0$:

$$b(\ln b - 1) = 0 \quad\Rightarrow\quad \ln b = 1 \quad\Rightarrow\quad b = e.$$