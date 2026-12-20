---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q330.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-28, find a formula for $f^{-1}(x)$ and then verify that $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ (see Examples 2 and 3).

$f(x) = x^{5/2}$, $x \ge 0$

## Hint

Write $y = x^{5/2}$ and raise both sides to the power $2/5$.

## Solution

The domain of $f$ is $x \ge 0$ and its range is $y \ge 0$. Set $y = x^{5/2}$ and raise both sides to the power $2/5$:
$$x = y^{2/5}.$$
Hence
$$f^{-1}(x) = x^{2/5}, \qquad x \ge 0.$$

Verification, for $x \ge 0$:
$$f^{-1}(f(x)) = \left(x^{5/2}\right)^{2/5} = x, \qquad f(f^{-1}(x)) = \left(x^{2/5}\right)^{5/2} = x.$$

$$\boxed{f^{-1}(x) = x^{2/5}, \quad x \ge 0}$$
