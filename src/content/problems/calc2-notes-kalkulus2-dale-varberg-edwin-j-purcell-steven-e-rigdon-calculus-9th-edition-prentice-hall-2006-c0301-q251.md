---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q251"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q251.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 3–14, find the indicated derivative (see Examples 1 and 2). Assume in each case that $x$ is restricted so that $\ln$ is defined.

$D_x \ln(x - 4)^3$

## Hint

Use $\ln u^3 = 3\ln u$ first, or apply the chain rule directly.

## Solution

For $x > 4$, $\ln(x - 4)^3 = 3\ln(x - 4)$, so
$$D_x \ln(x - 4)^3 = 3 \cdot \frac{1}{x - 4} = \frac{3}{x - 4}.$$

The chain rule gives the same result: $\frac{3(x - 4)^2}{(x - 4)^3} = \frac{3}{x - 4}$.

$$\boxed{\frac{3}{x - 4}}$$
