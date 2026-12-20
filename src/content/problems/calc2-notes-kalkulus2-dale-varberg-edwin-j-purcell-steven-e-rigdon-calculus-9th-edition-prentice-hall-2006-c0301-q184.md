---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q184.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The solids obtained by revolving the region of Problem 7 about $x = 0$ and $x = 1$ have the same volume.

## Hint

The region of Problem 7 lies between $y = x - x^2$ and the x-axis, and it is symmetric about the line $x = 1/2$.

## Solution

The region is $0 \le x \le 1$ with $0 \le y \le x - x^2$. It is symmetric about $x = 1/2$, since replacing $x$ by $1 - x$ leaves $x - x^2$ unchanged and swaps the lines $x = 0$ and $x = 1$, which means revolution about either line gives congruent solids.

Directly, about $x = 0$ (shells):

$$V_0 = 2\pi \int_0^1 x(x - x^2)\, dx = 2\pi\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{\pi}{6}.$$

About $x = 1$:

$$V_1 = 2\pi \int_0^1 (1 - x)(x - x^2)\, dx = 2\pi \int_0^1 (1 - x)^2 x\, dx = 2\pi\left(\frac{1}{2} - \frac{2}{3} + \frac{1}{4}\right) = \frac{\pi}{6}.$$

The volumes are equal.

$$\boxed{\text{True}}$$
