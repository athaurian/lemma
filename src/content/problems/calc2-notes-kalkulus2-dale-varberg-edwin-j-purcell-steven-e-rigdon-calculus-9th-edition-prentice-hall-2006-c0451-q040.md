---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 28
question_label: "8.4 Exercise 28"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q040.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_2^4 \frac{dx}{\sqrt{4x-x^2}}$$

## Hint

Complete the square: $4x-x^2 = 4-(x-2)^2$, then use the arcsine form.

## Solution

Complete the square: $4x-x^2 = 4-(x-2)^2$. Then

$$\int_2^4 \frac{dx}{\sqrt{4-(x-2)^2}} = \left[\arcsin\frac{x-2}{2}\right]_2^4 = \arcsin 1 - \arcsin 0 = \frac{\pi}{2}.$$

The integrand is unbounded as $x \to 4^-$, and the improper integral converges to $\frac{\pi}{2}$.