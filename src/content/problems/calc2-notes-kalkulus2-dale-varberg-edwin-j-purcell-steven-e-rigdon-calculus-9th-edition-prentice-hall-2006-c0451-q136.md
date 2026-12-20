---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "Sample Test 41"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q136.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 41-44, use a comparison test (see Problem 46 of Section 8.4) to decide whether each integral converges or diverges.

$$\int_1^\infty \frac{dx}{\sqrt{x^6+x}}$$

## Hint

For $x \ge 1$, $x^6+x \ge x^6$.

## Solution

For $x \ge 1$, $x^6 + x \ge x^6$, so

$$0 \le \frac{1}{\sqrt{x^6+x}} \le \frac{1}{\sqrt{x^6}} = \frac{1}{x^3}.$$

Since $\int_1^\infty x^{-3}dx$ converges, the given integral converges by comparison.