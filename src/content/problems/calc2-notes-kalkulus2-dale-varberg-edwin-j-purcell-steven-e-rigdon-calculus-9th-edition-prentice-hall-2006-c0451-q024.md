---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q024"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "8.4 Exercise 12"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q024.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{\sqrt{5}}^{\sqrt{8}} \frac{x}{(16-2x^2)^{2/3}}\,dx$$

## Hint

Substitute $u = 16 - 2x^2$. The interval ends where $u = 0$.

## Solution

Let $u = 16-2x^2$, $du = -4x\,dx$. As $x$ runs from $\sqrt{5}$ to $\sqrt{8}$, $u$ runs from $6$ to $0$, and

$$\int \frac{x\,dx}{(16-2x^2)^{2/3}} = -\frac{1}{4}\int u^{-2/3}\,du = -\frac{3}{4}u^{1/3} = -\frac{3}{4}(16-2x^2)^{1/3}.$$

Hence

$$\int_{\sqrt{5}}^{\sqrt{8}} \frac{x\,dx}{(16-2x^2)^{2/3}} = \left[-\frac{3}{4}(16-2x^2)^{1/3}\right]_{\sqrt{5}}^{\sqrt{8}} = 0 + \frac{3}{4}\sqrt[3]{6} = \frac{3\sqrt[3]{6}}{4}.