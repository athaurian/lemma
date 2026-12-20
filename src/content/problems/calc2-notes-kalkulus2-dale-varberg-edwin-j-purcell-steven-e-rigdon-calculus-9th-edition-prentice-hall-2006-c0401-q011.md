---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q011"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 58
question_label: "7.2 Exercise 58"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q011.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 55-61, derive the given reduction formula using integration by parts.*

$$\int (\ln x)^{\alpha}\,dx = x(\ln x)^{\alpha} - \alpha\int (\ln x)^{\alpha-1}\,dx$$

## Hint

Take $u = (\ln x)^{\alpha}$ and $dv = dx$.

## Solution

Let $I_{\alpha} = \int (\ln x)^{\alpha}dx$ and take $u = (\ln x)^{\alpha}$, $dv = dx$. Then $du = \alpha(\ln x)^{\alpha-1}\frac{1}{x}dx$ and $v = x$, so

$$I_{\alpha} = x(\ln x)^{\alpha} - \alpha\int x(\ln x)^{\alpha-1}\frac{1}{x}\,dx = \boxed{x(\ln x)^{\alpha} - \alpha I_{\alpha-1}}.$$

