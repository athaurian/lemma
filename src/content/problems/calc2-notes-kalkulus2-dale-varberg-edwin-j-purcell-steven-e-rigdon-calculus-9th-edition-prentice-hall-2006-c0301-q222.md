---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 18-23, write an expression involving integrals that represents the required concept. Refer to Figure 2.

The total surface area of the solid of Problem 19.

## Hint

Revolve each boundary curve about the $x$-axis, then add the two annular end faces.

## Solution

The solid is $R$ revolved about the $x$-axis (assuming $0 \le g(x) \le f(x)$). Revolving the upper curve gives area $2\pi\int_a^b f(x)\sqrt{1 + [f'(x)]^2}\, dx$, and revolving the lower curve gives $2\pi\int_a^b g(x)\sqrt{1 + [g'(x)]^2}\, dx$. The vertical sides at $x = a$ and $x = b$ sweep out annular end faces of areas $\pi\left([f(a)]^2 - [g(a)]^2\right)$ and $\pi\left([f(b)]^2 - [g(b)]^2\right)$. Hence the total surface area is

$$S = 2\pi\int_a^b f(x)\sqrt{1 + [f'(x)]^2}\, dx + 2\pi\int_a^b g(x)\sqrt{1 + [g'(x)]^2}\, dx + \pi\left([f(a)]^2 - [g(a)]^2\right) + \pi\left([f(b)]^2 - [g(b)]^2\right).$$

$$\boxed{S = 2\pi\int_a^b f(x)\sqrt{1 + [f'(x)]^2}\, dx + 2\pi\int_a^b g(x)\sqrt{1 + [g'(x)]^2}\, dx + \pi\left([f(a)]^2 - [g(a)]^2\right) + \pi\left([f(b)]^2 - [g(b)]^2\right)}$$
