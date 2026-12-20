---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.10 Concepts Test 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q207.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_a^b\int_a^b f(x)f(y)\,dy\,dx = \left[\int_a^b f(x)\,dx\right]^2$$

## Hint

The integrand is a product of a function of $x$ and a function of $y$, so the iterated integral factors into two single integrals.

## Solution

For fixed $x$ the inner integral is $f(x)\int_a^b f(y)\,dy$, so
$$\int_a^b\int_a^b f(x)f(y)\,dy\,dx = \left(\int_a^b f(x)\,dx\right)\left(\int_a^b f(y)\,dy\right) = \left[\int_a^b f(x)\,dx\right]^2,$$
after renaming the dummy variable $y$ to $x$ in the second factor. The assertion is **true**.
