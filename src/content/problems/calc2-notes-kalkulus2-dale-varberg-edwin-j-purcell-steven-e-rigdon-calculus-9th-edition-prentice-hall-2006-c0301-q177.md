---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q177"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 1
question_label: "1"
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
correct_choice: "false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q177.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The area of the region bounded by $y = \cos x$, $y = 0$, $x = 0$, and $x = \pi$ is $\int_0^{\pi} \cos x \, dx$.

## Hint

The region lies on both sides of the x-axis, so compare the integral with the area obtained by integrating $|\cos x|$.

## Solution

On $[0, \pi]$ the cosine is positive on $[0, \pi/2]$ and negative on $[\pi/2, \pi]$. The area of the region is the integral of the absolute value:

$$\int_0^{\pi} |\cos x|\, dx = \int_0^{\pi/2} \cos x\, dx - \int_{\pi/2}^{\pi} \cos x\, dx = 1 - (-1) = 2.$$

The integral in the assertion is

$$\int_0^{\pi} \cos x\, dx = \left[ \sin x \right]_0^{\pi} = 0,$$

because the positive and negative parts cancel. Since $2 \ne 0$, the assertion is false.

$$\boxed{\text{False}}$$
