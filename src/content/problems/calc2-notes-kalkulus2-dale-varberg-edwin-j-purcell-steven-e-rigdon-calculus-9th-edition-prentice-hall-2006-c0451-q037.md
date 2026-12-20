---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "8.4 Exercise 25"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q037.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^{\pi} \frac{dx}{\cos x-1}$$

## Hint

The integrand is unbounded at both endpoints. An antiderivative is $\cot(x/2)$.

## Solution

On $[0,\pi]$ we have $\cos x - 1 \le 0$, with equality at both endpoints, so the integrand is unbounded at $0$ and $\pi$. Since

$$\frac{d}{dx}\cot\frac{x}{2} = -\frac{1}{2}\csc^2\frac{x}{2} = -\frac{1}{1-\cos x} = \frac{1}{\cos x - 1},$$

an antiderivative is $\cot(x/2)$. As $x \to 0^+$, $\cot(x/2) \to +\infty$, so the integral diverges.