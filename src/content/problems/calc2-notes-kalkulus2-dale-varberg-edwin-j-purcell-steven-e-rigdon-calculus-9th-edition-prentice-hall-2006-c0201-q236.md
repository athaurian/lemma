---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 59
question_label: "Sample Test 59"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 53-67, evaluate the indicated integrals.

$$\int (x + 1)\tan^2(3x^2 + 6x)\sec^2(3x^2 + 6x)\,dx$$

## Hint

Look for a substitution $u$ whose derivative appears in the integrand (up to a constant).

## Solution

Let $u = \tan(3x^2 + 6x)$, $du = 6(x+1)\sec^2(3x^2+6x)\,dx$:
$$\boxed{F = \frac{\tan^3(3x^2 + 6x)}{18} + C}$$
Differentiating confirms the result.
