---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q143"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 39
question_label: "Concepts Test 39"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q143.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

The Maclaurin polynomial of order 3 for $f(x) = 2x^3 - x^2 + 7x - 11$ is an exact representation of $f(x)$.

## Hint

The Maclaurin polynomial of order 3 of a polynomial of degree 3 is the polynomial itself.

## Solution

True. For $f(x) = 2x^3 - x^2 + 7x - 11$: $f(0) = -11$, $f'(x) = 6x^2 - 2x + 7$ so $f'(0) = 7$, $f''(x) = 12x - 2$ so $f''(0) = -2$, and $f'''(x) = 12$ so $f'''(0) = 12$. Hence
$$P_3(x) = -11 + 7x - \frac{2}{2}x^2 + \frac{12}{6}x^3 = -11 + 7x - x^2 + 2x^3 = f(x).$$
Since all higher derivatives vanish, the remainder is zero and the representation is exact.
