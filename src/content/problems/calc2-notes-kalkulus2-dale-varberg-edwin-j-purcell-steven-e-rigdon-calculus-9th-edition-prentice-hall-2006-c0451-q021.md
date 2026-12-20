---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q021"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 9
question_label: "8.4 Exercise 9"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q021.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{-1}^{128} x^{-5/7}\,dx$$

## Hint

The integrand is unbounded at $x=0$. An antiderivative is $\frac{7}{2}x^{2/7}$, which is continuous at $0$.

## Solution

The integrand is unbounded at $x=0$. With the real interpretation of odd roots, $\frac{d}{dx}\left[\frac{7}{2}x^{2/7}\right] = x^{-5/7}$ for $x \neq 0$, and $\frac{7}{2}x^{2/7}$ is continuous at $0$. Hence

$$\int_{-1}^{128} x^{-5/7}\,dx = \left[\frac{7}{2}x^{2/7}\right]_{-1}^{128} = \frac{7}{2}\left(128^{2/7} - (-1)^{2/7}\right) = \frac{7}{2}(4 - 1) = \frac{21}{2}.$$

The integral converges to $\frac{21}{2}$.