---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 19
question_label: "8.4 Exercise 19"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q031.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^{\pi/4} \tan 2x\,dx$$

## Hint

The integrand blows up at $x = \pi/4$. Use the antiderivative $-\frac{1}{2}\ln|\cos 2x|$.

## Solution

The integrand is unbounded as $x \to \pi/4$ because $\tan 2x \to \infty$. An antiderivative is

$$\int \tan 2x\,dx = -\frac{1}{2}\ln|\cos 2x|.$$

As $x \to (\pi/4)^-$, $\cos 2x \to 0^+$, so $-\frac{1}{2}\ln|\cos 2x| \to +\infty$. The integral diverges.