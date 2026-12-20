---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q060"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 48
question_label: "8.4 Exercise 48"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use the Comparison Test of Problem 46 to show that $\int_2^\infty \frac{1}{\sqrt{x+2}-1}\,dx$ diverges.

## Hint

Show the integrand is at least a constant multiple of $1/\sqrt{x}$, whose integral diverges.

## Solution

For $x \ge 2$ we have $x+2 \le 2x$, so $\sqrt{x+2} \le \sqrt{2x}$ and therefore

$$\sqrt{x+2}-1 \le \sqrt{x+2} \le \sqrt{2x}.$$

Since all quantities are positive,

$$\frac{1}{\sqrt{x+2}-1} \ge \frac{1}{\sqrt{2x}}.$$

The comparison integral diverges:

$$\int_2^\infty \frac{dx}{\sqrt{2x}} = \frac{1}{\sqrt{2}}\int_2^\infty x^{-1/2}dx = \infty.$$

By the Comparison Test, $\int_2^\infty \frac{dx}{\sqrt{x+2}-1}$ diverges.