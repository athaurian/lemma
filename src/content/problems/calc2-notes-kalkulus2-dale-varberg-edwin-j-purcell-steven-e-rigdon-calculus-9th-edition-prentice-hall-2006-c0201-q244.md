---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q244"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 67
question_label: "Sample Test 67"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q244.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 53-67, evaluate the indicated integrals.

$$\int \frac{y^2 + y + 1}{\sqrt[3]{2y^3 + 3y^2 + 6y}}\,dy$$

## Hint

Look for a substitution $u$ whose derivative appears in the integrand (up to a constant).

## Solution

Let $u = 2y^3 + 3y^2 + 6y$, $du = 6(y^2 + y + 1)\,dy$:
$$\boxed{F = \frac14(2y^3 + 3y^2 + 6y)^{2/3} + C}$$
Differentiating confirms the result.
