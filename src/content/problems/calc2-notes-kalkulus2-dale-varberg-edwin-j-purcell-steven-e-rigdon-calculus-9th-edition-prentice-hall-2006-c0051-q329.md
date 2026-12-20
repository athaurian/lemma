---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 60
question_label: "60"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Find the values of $a$ and $b$ so that the following function is continuous everywhere.
$$f(x) = \begin{cases} x + 1 & \text{if } x < 1 \\ ax + b & \text{if } 1 \le x < 2 \\ 3x & \text{if } x \ge 2 \end{cases}$$

## Hint

Match the one-sided limits at the glue points $x = 1$ and $x = 2$.

## Solution

At $x = 1$: $x + 1 \to 2$ from the left and $ax + b \to a + b$ from the right, so $a + b = 2$ (and $f(1) = a + b$). At $x = 2$: $ax + b \to 2a + b$ from the left and $3x \to 6$ from the right, so $2a + b = 6$. Subtracting gives $a = 4$, then $b = -2$.
