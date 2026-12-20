---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q007"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 54
question_label: "7.2 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q007.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 49-54, use integration by parts to derive the given formula.*

$$\int x^{\alpha}(\ln x)^2 \, dx = \frac{x^{\alpha+1}}{\alpha+1}(\ln x)^2 - 2\frac{x^{\alpha+1}}{(\alpha+1)^2}\ln x + 2\frac{x^{\alpha+1}}{(\alpha+1)^3} + C, \quad \alpha \neq -1$$

## Hint

Take $u = (\ln x)^2$ and $dv = x^{\alpha}dx$, then reuse the formula for $\int x^{\alpha}\ln x \, dx$.

## Solution

For $\alpha \neq -1$ take $u = (\ln x)^2$ and $dv = x^{\alpha}dx$, so $du = 2\ln x\cdot\frac{1}{x}dx$ and $v = \frac{x^{\alpha+1}}{\alpha+1}$:

$$\int x^{\alpha}(\ln x)^2 \, dx = \frac{x^{\alpha+1}}{\alpha+1}(\ln x)^2 - \frac{2}{\alpha+1}\int x^{\alpha}\ln x \, dx.$$

Using the result of the preceding formula, $\int x^{\alpha}\ln x \, dx = \frac{x^{\alpha+1}}{\alpha+1}\ln x - \frac{x^{\alpha+1}}{(\alpha+1)^2}$,

$$\int x^{\alpha}(\ln x)^2 \, dx = \frac{x^{\alpha+1}}{\alpha+1}(\ln x)^2 - \frac{2}{\alpha+1}\left(\frac{x^{\alpha+1}}{\alpha+1}\ln x - \frac{x^{\alpha+1}}{(\alpha+1)^2}\right).$$

Hence

$$\int x^{\alpha}(\ln x)^2 \, dx = \boxed{\frac{x^{\alpha+1}}{\alpha+1}(\ln x)^2 - 2\frac{x^{\alpha+1}}{(\alpha+1)^2}\ln x + 2\frac{x^{\alpha+1}}{(\alpha+1)^3} + C}, \quad \alpha \neq -1.$$

