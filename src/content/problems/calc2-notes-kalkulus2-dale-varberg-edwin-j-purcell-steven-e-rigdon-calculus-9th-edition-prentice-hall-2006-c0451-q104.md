---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 9
question_label: "Sample Test 9"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to0^+} (\sin x)^{1/x}$$

## Hint

This is a $0^\infty$ form. Take the logarithm.

## Solution

Let $y = (\sin x)^{1/x}$. Then

$$\ln y = \frac{\ln(\sin x)}{x}.$$

As $x \to 0^+$, $\ln(\sin x) \to -\infty$ while $x \to 0^+$, so $\ln y \to -\infty$. Hence $y = e^{\ln y} \to 0$. (Concretely, $\sin x \sim x$, so $\ln y \sim \frac{\ln x}{x} \to -\infty$.) The limit is $0$.