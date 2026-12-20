---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q010"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "8.4 Concepts Review 2"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q010.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Considered as an improper integral, $\int_0^1 (1/\sqrt{x})\,dx = \lim_{a \to 0^+} \int_a^1 x^{-1/2}\,dx =$ ____.

## Hint

Integrate $x^{-1/2}$ with the power rule on $[a,1]$, then let $a \to 0^+$.

## Solution

For $0 < a < 1$,

$$\int_a^1 x^{-1/2}\,dx = \bigl[2x^{1/2}\bigr]_a^1 = 2 - 2\sqrt{a}.$$

Letting $a \to 0^+$ gives $\lim_{a \to 0^+} (2 - 2\sqrt{a}) = 2$. The improper integral converges, and the missing value is **2**.