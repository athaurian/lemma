---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.10 Concepts Test 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q210.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_{-1}^1\int_{-1}^1 e^{x^2+2y^2}\,dy\,dx = 4\int_0^1\int_0^1 e^{x^2+2y^2}\,dy\,dx$$

## Hint

The integrand $e^{x^2+2y^2}$ is even in both $x$ and $y$.

## Solution

The square $[-1,1]\times[-1,1]$ splits into four unit squares, and $e^{x^2+2y^2}$ is unchanged when $x$ or $y$ is replaced by its negative. Each of the four unit squares contributes the same integral $\int_0^1\int_0^1 e^{x^2+2y^2}\,dy\,dx$, giving the factor $4$. The assertion is **true**.
