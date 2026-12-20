---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q221.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 18-23, write an expression involving integrals that represents the required concept. Refer to Figure 2.

The total length of the boundary of $R$.

## Hint

The boundary consists of the two curves plus the two vertical segments at $x = a$ and $x = b$.

## Solution

The upper boundary $y = f(x)$ has length $\int_a^b \sqrt{1 + [f'(x)]^2}\, dx$, and the lower boundary $y = g(x)$ has length $\int_a^b \sqrt{1 + [g'(x)]^2}\, dx$. Figure 2 also shows vertical sides at $x = a$ and $x = b$, of lengths $f(a) - g(a)$ and $f(b) - g(b)$ (with $f \ge g$). Adding the four pieces,

$$L = \int_a^b \sqrt{1 + [f'(x)]^2}\, dx + \int_a^b \sqrt{1 + [g'(x)]^2}\, dx + [f(a) - g(a)] + [f(b) - g(b)].$$

$$\boxed{L = \int_a^b \sqrt{1 + [f'(x)]^2}\, dx + \int_a^b \sqrt{1 + [g'(x)]^2}\, dx + [f(a) - g(a)] + [f(b) - g(b)]}$$
